/**Este import es para usar de forma correcta el req y res, evitando los any en el codigo */
import { Request, Response } from "express"
// Importar validationResult para manejar errores de validación
import { validationResult } from "express-validator"
// Importar slug para crear handles únicos
import slug from 'slug'
// Importar el modelo de usuario
import User from "../models/User"
// Importar la función para hashear contraseñas y verificar contraseñas
import { checkPassword } from "../utils/auth" //verificar
import { hashPassword } from "../utils/auth" // hashear
import { generateJWT } from "../utils/jwt"

// Crear cuenta de usuario con esta función nos aseguramos que no se repitan correos ni handles
export const createrAccount =  async (req: Request, res: Response) =>{

    // Verificar si los datos del usuario ya existen
    const {email, password} = req.body
    // Verificar si el correo ya está registrado
    const userExists = await User.findOne({email})
    if(userExists){
        const error = new Error('El correo ya está registrado')
        return res.status(409).json({ error: error.message })
    }

    const handle = slug(req.body.handle, '')
    // Verificar si el nombre de usuario ya está en uso
    const handleExists = await User.findOne({handle})
    if(handleExists){
        const error = new Error('El Nombre de usuario no disponible')
        return res.status(409).json({ error: error.message })
    }
    // Crear el nuevo usuario con los datos proporcionados
    const user = new User(req.body)
    user.password = await hashPassword(password)
    await user.save()
    res.status(201).send('Usuario registrado correctamente')
}

    // Iniciar sesión de usuario
export const login = async (req: Request, res: Response) =>{
    // Manejar errores de validación
    let errors = validationResult(req)
    if(!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()})
    }
    // Extraer email y contraseña del cuerpo de la solicitud
    const {email, password} = req.body
    // Verificar si el usuario existe
    const user = await User.findOne({email})
    if(!user){
        const error = new Error('El Usuario no esta registrado')
        return res.status(404).json({ error: error.message })
    }

    // Verificar la contraseña
    const isCorrectPassword = await checkPassword(password, user.password)
    if(!isCorrectPassword){
        const error = new Error('La contraseña es incorrecta')
        return res.status(401).json({ error: error.message })
    }

    const token = generateJWT({ id: user._id })

    res.send(token)

}