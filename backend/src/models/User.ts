import mongoose, { Schema } from 'mongoose';

// definimos la interfaz para el modelo de usuario
export interface IUser {
    handle: string
    name: string
    email: string
    password: string
}
// EL esquema de mongoose nos permite definir la estructura de los documentos en una colección
// en este caso, la colección de usuarios del schema debe ser un espejo de la interfaz IUser
// definimos el esquema para el modelo de usuario
const userSchema = new Schema({
    handle: {
        // el tipo de dato es String(cadena de texto)
        type: String,
        // el nombre es obligatorio
        required: true,
        // eliminar espacios al inicio y al final
        trim: true,
        // convertir a minusculas
        lowercase: true,
        // el handle debe ser unico para estos casos tenemos unique de mongoose
        unique: true
    },
    name: {
        // el tipo de dato es String(cadena de texto)
        type: String,
        // el nombre es obligatorio
        required: true,
        // eliminar espacios al inicio y al final
        trim: true
    },
    email: {
        // el tipo de dato es String(cadena de texto)
        type: String,
        // el nombre es obligatorio
        required: true,
        // eliminar espacios al inicio y al final
        trim: true,
        // el email debe ser unico para estos casos tenemos unique de mongoose
        unique: true

    },
    password: {
        // el tipo de dato es String(cadena de texto)
        type: String,
        // el nombre es obligatorio
        required: true,
        // eliminar espacios al inicio y al final
        trim: true
    }
})

// vamos a definir el modelo para exportarlo
// el modelo se llama User y usa el esquema userSchema
const User = mongoose.model<IUser>('User', userSchema);

export default User;