import { Link } from "react-router-dom" // Importa Link desde react-router-dom
import { useForm } from "react-hook-form" // Importa useForm desde react-hook-form
import { isAxiosError } from "axios"; // Importa axios e isAxiosError desde axios
import { toast } from "sonner" // Importa Toast desde sonner para notificaciones tipo toast
import type { RegisterFrom } from "../types/index" // Importa el tipo RegisterFrom desde types
import ErrorsMessage from "../components/ErrorMessage"; // Importa el componente ErrorsMessage
import api from "../config/axios"; // Importa la instancia de axios configurada

export default function RegisterView() {

    const initialValues : RegisterFrom = {
        name: '',
        email: '',
        handle: '',
        password: '',
        password_confirmation: ''
    }

    const { register, watch, reset, handleSubmit, formState: { errors } } = useForm({defaultValues : initialValues})

    const password = watch("password")

    const handleRegister = async (formData : RegisterFrom) => {
        try {
          const {data} = await api.post(`/auth/register`, formData)
          toast.success(data)
          reset()
        } catch (error) {
          if (isAxiosError(error) && error.response ) {
            toast.error(error.response.data.error)
          }
        }
    }

  return (
    <>
      <h1 className=" text-4xl text-white font-bold">Crear cuenta</h1>

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
      >
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2xl text-slate-500">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            placeholder="Tu Nombre"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("name", {
                required: "El Nombre es obligatorio"
            })}
          />

          {errors.name && <ErrorsMessage>{errors.name.message}</ErrorsMessage>}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="email" className="text-2xl text-slate-500">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            placeholder="Email de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("email", {
                required: "El Email es obligatorio",
                pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "E-mail no válido",
                },
            })}
            />
            {errors.email && <ErrorsMessage>{errors.email.message}</ErrorsMessage>}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="handle" className="text-2xl text-slate-500">
            Handle
          </label>
          <input
            id="handle"
            type="text"
            placeholder="Nombre de usuario: sin espacios"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("handle", {
                required: "El Handle es obligatorio"
            })}
          />
            {errors.handle && <ErrorsMessage>{errors.handle.message}</ErrorsMessage>}

        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="password" className="text-2xl text-slate-500">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Password de Registro"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("password", {
                required: "El Password es obligatorio",
                minLength: {
                    value: 8,
                    message: "El Password debe tener al menos 8 caracteres"
                }
            })}
          />
            {errors.password && <ErrorsMessage>{errors.password.message}</ErrorsMessage>}

        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label
            htmlFor="password_confirmation"
            className="text-2xl text-slate-500"
          >
            Repetir Password
          </label>
          <input
            id="password_confirmation"
            type="password"
            placeholder="Repetir Password"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            {...register("password_confirmation", {
                required: "Repetir Password es obligatorio",
                validate: (value) => value === password || "Los passwords no coinciden"
            })}
          />
            {errors.password_confirmation && <ErrorsMessage>{errors.password_confirmation.message}</ErrorsMessage>}

        </div>

        <input
          type="submit"
          className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
          value="Crear Cuenta"
        />
      </form>

      <nav className=" mt-4">
        <Link
          className=" text-center text-white text-lg block"
          to="/auth/login"
        >
          Iniciar sesión
        </Link>
      </nav>
    </>
  );
}
