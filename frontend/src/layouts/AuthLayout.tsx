import { Outlet } from "react-router-dom";
import { Toaster} from "sonner" // Importa Toaster desde sonner para notificaciones tipo toast

export default function AuthLayout() {
    return (
    <>
        <div className=" bg-slate-800 min-h-screen">
            <div className=" max-w-lg mx-auto pt-10 px-5">
                <img src="/logo.svg" alt="Logotipo Devtree" />
                <div>
                    <Outlet />
                </div>
            </div>
        </div>

        <Toaster position="top-right"/>
    </>
    )
}