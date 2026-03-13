import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../services/api";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Swal from "sweetalert2";


function UserCreate () {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})
    const [form, setForm] = useState({
        email: "",
        username: "",
        password: "",
        firstname: "",
        lastname: "",
        phone: "",
        city: "",
        street: "",
        number: "",
        zipcode: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm({ ...form, [name]: value })
        if (errors[name]) {
            setErrors({ ...errors, [name]: "" })
        }
    }

    const validate = () => {
        const newErrors = {}
        if (!form.firstname.trim()) newErrors.firstname = "El nombre es requerido"
        if (!form.lastname.trim()) newErrors.lastname = "El apellido es requerido"
        if (!form.email.trim()) {
            newErrors.email = "El email es requerido"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Email inválido"
        }
        if (!form.username.trim()) newErrors.username = "El usuario es requerido"
        if (!form.password.trim()) {
            newErrors.password = "La contraseña es requerida"
        } else if (form.password.length < 4) {
            newErrors.password = "Mínimo 4 caracteres"
        }
        if (!form.phone.trim()) newErrors.phone = "El teléfono es requerido"
        if (!form.city.trim()) newErrors.city = "La ciudad es requerida"
        if (!form.street.trim()) newErrors.street = "La calle es requerida"

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async () => {
        if (!validate()) {
            Swal.fire("Campos incompletos", "Revisa los campos marcados en rojo", "warning")
            return
        }

        setLoading(true)
        try {
            const userData = {
                email: form.email,
                username: form.username,
                password: form.password,
                name: {
                    firstname: form.firstname,
                    lastname: form.lastname
                },
                address: {
                    city: form.city,
                    street: form.street,
                    number: parseInt(form.number) || 0,
                    zipcode: form.zipcode,
                    geolocation: { lat: "0", long: "0" }
                },
                phone: form.phone
            }

            const result = await createUser(userData)
            console.log(result)
            Swal.fire({
                icon: "success",
                title: "Usuario creado",
                text: `Usuario registrado con ID: ${result.id}`,
                timer: 2000,
                showConfirmButton: false
            })
            navigate("/list")
        } catch {
            Swal.fire("Error", "No se pudo crear el usuario", "error")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <Button type="secondary" text="← Volver" action={() => navigate("/list")} />

            <h2>Nuevo Usuario</h2>
            <p style={{color: "#757575", fontSize: "14px", marginBottom: "20px"}}>
                Completa el formulario para registrar un nuevo usuario
            </p>

            <h4>Información Personal</h4>
            <div className="form-row">
                <Input label="Nombre" name="firstname" value={form.firstname} onChange={handleChange} placeholder="John" error={errors.firstname} required />
                <Input label="Apellido" name="lastname" value={form.lastname} onChange={handleChange} placeholder="Doe" error={errors.lastname} required />
            </div>
            <div className="form-row">
                <Input label="Email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@email.com" error={errors.email} required />
                <Input label="Teléfono" name="phone" value={form.phone} onChange={handleChange} placeholder="1-234-567-8901" error={errors.phone} required />
            </div>

            <h4>Credenciales</h4>
            <div className="form-row">
                <Input label="Usuario" name="username" value={form.username} onChange={handleChange} placeholder="johndoe" error={errors.username} required />
                <Input label="Contraseña" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••" error={errors.password} required />
            </div>

            <h4>Dirección</h4>
            <div className="form-row">
                <Input label="Ciudad" name="city" value={form.city} onChange={handleChange} placeholder="Ciudad" error={errors.city} required />
                <Input label="Calle" name="street" value={form.street} onChange={handleChange} placeholder="Calle" error={errors.street} required />
            </div>
            <div className="form-row">
                <Input label="Número" name="number" value={form.number} onChange={handleChange} placeholder="123" />
                <Input label="Código Postal" name="zipcode" value={form.zipcode} onChange={handleChange} placeholder="12345" />
            </div>

            <div style={{marginTop: "16px", display: "flex", justifyContent: "flex-end", gap: "8px"}}>
                <Button type="secondary" text="Cancelar" action={() => navigate("/list")} />
                <Button type="success" text={loading ? "Creando..." : "Crear Usuario"} action={handleSubmit} disabled={loading} />
            </div>
        </div>
    )
}

export default UserCreate;
