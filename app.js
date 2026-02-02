import express from 'express'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app=express()

// middleware
app.use(express.json())
app.use('/api/auth',authRoutes)

app.get('/',(req,res)=>{
    res.send('UserAuth api is runnig')
})

export default app