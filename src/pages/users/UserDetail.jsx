import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById } from "../../services/api";
import Button from "../../components/Button";
import Swal from "sweetalert2";


function UserDetail () {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await getUserById(id)
                console.log(data)
                setUser(data)
            } catch {
                Swal.fire("Error", "No se pudo cargar el usuario", "error")
                navigate("/list")
            } finally {
                setLoading(false)
            }
        }
        fetchUser()
    }, [id, navigate])

    if (loading) {
        return <p>Cargando usuario...</p>
    }

    if (!user) return null

    return (
        <div>
            <Button type="secondary" text="← Volver" action={() => navigate("/list")} />

            <div className="detail-card">
                <div className="user-avatar">
                    {user.name.firstname[0]}{user.name.lastname[0]}
                </div>
                <h2>{user.name.firstname} {user.name.lastname}</h2>
                <p style={{color: "#757575"}}>@{user.username}</p>

                <div className="info-grid">
                    <div className="info-item">
                        <label>Email</label>
                        <p>{user.email}</p>
                    </div>
                    <div className="info-item">
                        <label>Teléfono</label>
                        <p>{user.phone}</p>
                    </div>
                    <div className="info-item">
                        <label>Ciudad</label>
                        <p>{user.address.city}</p>
                    </div>
                    <div className="info-item">
                        <label>Calle</label>
                        <p>{user.address.street} #{user.address.number}</p>
                    </div>
                    <div className="info-item">
                        <label>Código Postal</label>
                        <p>{user.address.zipcode}</p>
                    </div>
                    <div className="info-item">
                        <label>ID</label>
                        <p>{user.id}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserDetail;
