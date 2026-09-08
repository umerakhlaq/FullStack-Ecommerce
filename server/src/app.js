// const express = require('express');
// const cookieParser = require('cookie-parser');
// const dotenv = require('dotenv');
// const { connectDB } = require('./config/database');
// const { authRouter } = require('./router/auth.js');
// const { productRouter } = require('./router/product.js');
// const { adminRouter } = require('./router/admin.js');
// const orderRouter = require('./router/orders.js');
// const cors = require('cors');
// const { AuthMiddleware } = require('./middleware/auth.js');

// dotenv.config();

// const app = express();

// app.use(cors({
//     origin:'http://localhost:5173',  
//     credentials: true
// }));

// app.use(express.json());
// app.use(cookieParser());


// app.use('/products', productRouter);
// app.use('/admin', AuthMiddleware, adminRouter);
// app.use('/orders', AuthMiddleware, orderRouter);
// app.use('/auth', authRouter);




// const port = process.env.PORT || 5000;


// connectDB().then(() => {
//     console.log("Database connected successfully");
//     app.listen(port, () => {
//         console.log(`Server is running on port ${port}`);
//     });

// }).catch((err) => {
//     console.log("Database connection failed", err);
// });





const express = require('express');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const cors = require('cors');
const { connectDB } = require('./config/database');
const { authRouter } = require('./router/auth.js');
const { productRouter } = require('./router/product.js');
const { adminRouter } = require('./router/admin.js');
const orderRouter = require('./router/orders.js');
const { AuthMiddleware } = require('./middleware/auth.js');

dotenv.config();

const app = express();

// 🔴 1. Allowed Origins ki list
const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:3000'
];

// 🔴 2. Bulletproof Manual CORS Middleware (Browser CORS block nahi karega)
app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    }
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Preflight OPTIONS Request ko handle karo
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    next();
});

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// 🔴 3. Routes setup
app.use('/products', productRouter); // Public + Protected routes router ke andar hain
app.use('/auth', authRouter);
app.use('/admin', AuthMiddleware, adminRouter);
app.use('/orders', AuthMiddleware, orderRouter);

const port = process.env.PORT || 5000;

connectDB().then(() => {
    console.log("Database connected successfully");
    if (process.env.NODE_ENV !== 'production') {
        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    }
}).catch((err) => {
    console.log("Database connection failed", err);
});

// 🔴 4. Vercel deployment ke liye zaroori
module.exports = app;