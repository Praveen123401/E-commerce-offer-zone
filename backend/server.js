import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './database/db.js'
import mongoose from 'mongoose'
import userRoute from './routes/useRoute.js'
import productRoute from './routes/productRoute.js'
import orderRoute from './routes/orderRoute.js'
import discountRoute from './routes/discountRoute.js'
import exchangeReturnRoute from './routes/exchangeReturnRoute.js'
import offerRoute from './routes/offerRoute.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174"
  ],
  credentials: true
}))

console.log('MONGO_URI present in env:', !!process.env.MONGO_URI)

// API routes
app.use('/api/v1/users', userRoute)
app.use('/api/v1/products', productRoute)
app.use('/api/v1/orders', orderRoute)
app.use('/api/v1/discounts', discountRoute)
app.use('/api/v1/exchange-return', exchangeReturnRoute)
app.use('/api/v1/offers', offerRoute)

// health check
app.get('/health', (req, res) => {
  res.json({ mongoState: mongoose.connection.readyState });
});

const start = async () => {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()

