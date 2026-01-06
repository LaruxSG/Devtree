// este es la app del servidor
import express from 'express' // Usando ES Modules
import 'dotenv/config'
import router from './router'
import { connectDB } from './config/db'

const app = express()

connectDB()

// ** Leer Datos JSON del body **
app.use(express.json())

app.use('/', router)


export default app;