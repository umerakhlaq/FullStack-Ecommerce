const express = require('express');
const { Product } = require('../model/products');
const { User } = require('../model/auth');
const { Order } = require('../model/orders');
const { checkRole } = require('../middleware/rbac');
const adminRouter = express.Router();

// --- SUPER ADMIN ROUTES ---

// Get all users (Super Admin only)
adminRouter.get('/users', checkRole(['superadmin']), async (req, res) => {
    try {
        const users = await User.find({role: 'user'}).select('-password');
        res.json({ message: "Users fetched successfully", users });
    } catch (error) {
        res.status(400).json({ message: "Failed to fetch users", error: error.message });
    }
});

adminRouter.get('/admins', checkRole(['superadmin']), async (req, res) => {
    try {
        const users = await User.find({role: 'admin'}).select('-password');
        res.json({ message: "Admins fetched successfully", users });
    } catch (error) {
        res.status(400).json({ message: "Failed to fetch admins", error: error.message });
    }
});

// Update user details (Super Admin only)
adminRouter.patch('/users/:id', checkRole(['superadmin']), async (req, res) => {
    try {
        const allowedUpdates = ['name', 'email', 'role', 'gender', 'age', 'about', 'photoUrl'];
        const updates = Object.keys(req.body);
        const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

        if (!isValidOperation) {
            return res.status(400).json({ message: "Invalid updates!" });
        }

        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        updates.forEach((update) => user[update] = req.body[update]);
        await user.save();

        const updatedUser = user.toObject();
        delete updatedUser.password;

        res.json({ message: "User updated successfully", user: updatedUser });
    } catch (error) {
        console.error("ADMIN USER UPDATE ERROR:", error);
        res.status(400).json({ message: "Failed to update user", error: error.message });
    }
});

// Delete user (Super Admin only)
adminRouter.delete('/users/:id', checkRole(['superadmin']), async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("ADMIN USER DELETE ERROR:", error);
        res.status(400).json({ message: "Failed to delete user", error: error.message });
    }
});

// Get all orders (Super Admin only)
adminRouter.get('/all-orders', checkRole(['superadmin']), async (req, res) => {
    try {
        const orders = await Order.find({}).populate('buyerId', 'name email').populate('items.productId');
        res.json({ message: "All system orders fetched", orders });
    } catch (error) {
        res.status(400).json({ message: "Failed to fetch orders", error: error.message });
    }
});

// --- ADMIN ROUTES ---

// Get orders for products listed by THIS admin
adminRouter.get('/my-sales', checkRole(['admin', 'superadmin']), async (req, res) => {
    try {
        const { user } = req;

        // Find orders that contain items belonging to this admin
        const orders = await Order.find({ 'items.adminId': user._id })
            .populate('buyerId', 'name email')
            .populate('items.productId');

        // Filter items within each order to only show relevant ones for this admin
        // Note: Superadmins see everything anyway, but this is specific for 'my-sales' context
        const filteredOrders = orders.map(order => {
            const orderDoc = order.toObject();
            orderDoc.items = orderDoc.items.filter(item =>
                user.role === 'superadmin' || item.adminId.toString() === user._id.toString()
            );
            return orderDoc;
        });

        res.json({ message: "Sales data fetched", orders: filteredOrders });
    } catch (error) {
        res.status(400).json({ message: "Failed to fetch sales", error: error.message });
    }
});

// Update order status (Admin/Super Admin)
adminRouter.patch('/orders/:id/status', checkRole(['admin', 'superadmin']), async (req, res) => {
    try {
        const { status } = req.body;
        const { user } = req;
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        // Security check for regular Admins
        if (user.role === 'admin') {
            const hasAccess = order.items.some(item => item.adminId.toString() === user._id.toString());
            if (!hasAccess) {
                return res.status(403).json({ message: "Access Denied: You can only update orders containing your products" });
            }
        }

        order.status = status;
        await order.save();

        res.json({ message: `Order status updated to ${status}`, order });
    } catch (error) {
        res.status(400).json({ message: "Failed to update status", error: error.message });
    }
});

module.exports = { adminRouter };
