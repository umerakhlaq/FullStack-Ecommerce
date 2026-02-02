const mongoose = require('mongoose');
const { Product } = require('./src/model/products');
const { User } = require('./src/model/auth');
const dotenv = require('dotenv');

dotenv.config();

const sampleProducts = [
    {
        name: "Premium Leather Wallet",
        description: "Handcrafted genuine leather wallet with RFID protection and multiple card slots.",
        price: 1500,
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Wireless Noise Cancelling Headphones",
        description: "High-fidelity audio with active noise cancellation and 40-hour battery life.",
        price: 12000,
        category: "Electronics",
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Mechanical Gaming Keyboard",
        description: "RGB backlit mechanical keyboard with blue switches for a tactile gaming experience.",
        price: 4500,
        category: "Electronics",
        imageUrl: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Minimalist Ceramic Desk Lamp",
        description: "Modern ceramic base with a fabric shade, perfect for minimalist workspaces.",
        price: 2800,
        category: "Home Decor",
        imageUrl: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Organic Coffee Bean Blend",
        description: "Fair-trade organic Arabica beans roasted to perfection for a smooth, bold flavor.",
        price: 950,
        category: "Food & Beverage",
        imageUrl: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Steel Insulated Water Bottle",
        description: "Double-walled vacuum insulated bottle that keeps drinks cold for 24 hours.",
        price: 1200,
        category: "Lifestyle",
        imageUrl: "https://images.unsplash.com/photo-1602143307185-830590a0fc33?auto=format&fit=crop&q=80&w=400"
    }
];

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb+srv://umerakhlaq:umer123.@cluster0.sxq7fz8.mongodb.net/ecommerce");

        // Find the Super Admin to assign products
        const superAdmin = await User.findOne({ role: 'superadmin' });

        if (!superAdmin) {
            console.error("Super Admin not found! Please run node createSuperAdmin.js first.");
            process.exit(1);
        }

        // Add userId to each product
        const productsWithUserId = sampleProducts.map(p => ({
            ...p,
            userId: superAdmin._id
        }));

        // Optional: Clear existing products if you want a clean slate
        // await Product.deleteMany({});

        await Product.insertMany(productsWithUserId);

        console.log("6 sample products seeded successfully and assigned to Super Admin!");

    } catch (error) {
        console.error("Error seeding products:", error.message);
    } finally {
        mongoose.connection.close();
    }
};

seedProducts();
