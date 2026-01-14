// este es la app del servidor
import express from 'express' // Usando ES Modules
import cors from 'cors' // Importar el módulo CORS
import 'dotenv/config' // Cargar variables de entorno
import router from './router' // Importar las rutas
import { connectDB } from './config/db' // Importar la función de conexión a la base de datos
import { corsConfig } from './config/cors' // Importar configuración de CORS desde el archivo cors.ts

connectDB()

const app = express()

// ** Configurar CORS con las opciones importadas **
app.use(cors(corsConfig))

// ** Leer Datos JSON del body **
app.use(express.json())

app.use('/', router)


export default app;