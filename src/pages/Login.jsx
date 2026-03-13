import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";
import Swal from "sweetalert2";

function Login () {
    const navigate = useNavigate();
    const {login} = useAuth()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    const validate = () => {
        const newErrors = {}
        if (!username.trim()) newErrors.username = "El usuario es requerido"
        if (!password.trim()) newErrors.password = "La contraseña es requerida"
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleLogin = async () => {
        if (!validate()) return

        setLoading(true)
        try {
            await login(username, password)
            Swal.fire({
                icon: "success",
                title: "Bienvenido",
                text: `Sesión iniciada como ${username}`,
                timer: 1500,
                showConfirmButton: false
            })
            navigate("/dashboard")
        } catch {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Credenciales inválidas. Intenta de nuevo."
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <h1>Iniciar sesión</h1>
            <Input
                label="Usuario"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="usuario"
                error={errors.username}
                required
            />
            <Input
                label="Contraseña"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="contraseña"
                error={errors.password}
                required
            />

            <Button text={loading ? "Iniciando..." : "Iniciar sesión"} action={handleLogin} disabled={loading} />
        </div>
    )
}

export default Login;
