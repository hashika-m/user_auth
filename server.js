import app from './app.js'
import connectDB from './config/db.js'
connectDB()


const PORT=process.env.PORT || 8000

console.log('server started')
app.listen(PORT,()=>{
    console.log(`server is listening on ${PORT} `)
})