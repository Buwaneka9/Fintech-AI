import express from 'express';
import mongoose from 'mongoose';
import dotenv from "dotenv";
import ExpensesRoute from './Route/ExpensesRoute.js';
import budgetRoutes from './Route/budgetRoutes.js';
import incomeRoutes from './Route/incomeRoutes.js';
import userRoutes from './Route/UserRoute.js';
import adminRoutes from './Route/adminRoutes.js';
import cors from 'cors';






import cookieParser from 'cookie-parser';

dotenv.config();



const app = express();

app.use(cors());

app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

//route middleware

app.use("/api/Expenses",ExpensesRoute);
app.use("/api/budgets", budgetRoutes);
app.use('/api/incomes', incomeRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);



const PORT=process.env.PORT || 5000;
mongoose
    .connect(process.env.MONGO)
    .then(() => {
        console.log("MongoDB connected successfully!"); 
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err); 
    });





app.use((err, req, res, next) =>{
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    res.status(statusCode).json({
        success: false,
        statusCode,
        message
    })
})
 