const express = require("express");
const { User } = require("../model/auth");
const bcrypt = require('bcrypt');
const { AuthMiddleware } = require("../middleware/auth");
const { Product } = require("../model/products");
const { checkRole } = require("../middleware/rbac");
const productRouter = express.Router();


productRouter.get("/getAllProducts", async (req, res) => {
    try {
        const products = await Product.find({});
        res.send({ message: "Product data fetched successfully", products });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
});

productRouter.get("/my-products", checkRole(['admin', 'superadmin']), async (req, res) => {
    try {
        const { user } = req;
        const products = await Product.find({ userId: user._id });
        res.send({ message: "Your products fetched successfully", products });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
});

productRouter.get("/getProduct/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            throw new Error("Product not found");
        }

        res.send({ message: "Product fetched successfully", product });

    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });

    }
})

productRouter.post("/addProduct", checkRole(['admin', 'superadmin']), async (req, res) => {
    try {
        const { user } = req;


        const { name, description, price, category, imageUrl, inStock } = req.body;
        const product = new Product(
            {
                name,
                description,
                price,
                category,
                imageUrl,
                inStock,
                userId: user._id
            }
        );

        await product.save();
        res.send({ message: "Products added successfully", product });
    } catch (error) {
        console.error("ADD PRODUCT ERROR:", error);
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

productRouter.delete('/deleteProduct/:id', checkRole(['admin', 'superadmin']), async (req, res) => {
    try {
        const { id } = req.params;
        const { user } = req;

        const product = await Product.findById(id);

        if (!product) {
            throw new Error("Product not found");
        }

        // Check ownership: Allow if user is superadmin OR user is the owner
        if (user.role !== 'superadmin' && product.userId.toString() !== user._id.toString()) {
            throw new Error("Access Denied: You can only delete your own products");
        }

        await Product.findByIdAndDelete(id);

        res.send({ message: "Product deleted successfully", product });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });

    }
})

productRouter.patch('/updateProduct/:id', checkRole(['admin', 'superadmin']), async (req, res) => {
    try {
        const { id } = req.params;
        const { user } = req;
        const data = req.body;

        const product = await Product.findById(id);

        if (!product) {
            throw new Error("Product not found");
        }

        // Check ownership: Allow if user is superadmin OR user is the owner
        if (user.role !== 'superadmin' && product.userId.toString() !== user._id.toString()) {
            throw new Error("Access Denied: You can only update your own products");
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, data, { new: true });

        res.send({ message: "Product updated successfully", product: updatedProduct });

    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

module.exports = {
    productRouter
}




