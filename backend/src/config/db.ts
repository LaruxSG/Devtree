import mongoose from 'mongoose';
import colors from  'colors';


export const connectDB = async () => {
    try {
        const { connection } = await mongoose.connect(process.env.MONGO_URL);
        const url = `${connection.host}:${connection.port}`

        console.log(colors.bgBlue.italic.black(`MongoDB esta conectado en ${url}`) )
    } catch (error) {
        console.log(colors.bgRed.black(error.message) )
        process.exit(1);
    }
}
