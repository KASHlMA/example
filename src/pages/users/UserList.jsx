import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsers, deleteUser } from "../../services/api";
import Button from "../../components/Button";
import Swal from "sweetalert2";


function UserList () {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const getUsers = async ()=> {
        try {
            const response = await getAllUsers()
            console.log(response)
            setUsers(response)
        } catch {
            Swal.fire("Error", "No se pudieron cargar los usuarios", "error")
        } finally {
            setLoading(false)
        }
    }

    useEffect(()=>{
        getUsers()
    },[])

    const handleDelete = async (id, name) => {
        const result = await Swal.fire({
            title: "¿Eliminar usuario?",
            text: `Se eliminará a ${name}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d32f2f",
            cancelButtonColor: "#757575",
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        })

        if (result.isConfirmed) {
            try {
                await deleteUser(id)
                setUsers(users.filter(u => u.id !== id))
                Swal.fire({
                    icon: "success",
                    title: "Eliminado",
                    text: "Usuario eliminado correctamente",
                    timer: 1500,
                    showConfirmButton: false
                })
            } catch {
                Swal.fire("Error", "No se pudo eliminar el usuario", "error")
            }
        }
    }

    const handleView = (id) => {
        navigate(`/find/${id}`)
    }

    if (loading) {
        return <p>Cargando usuarios...</p>
    }

    return (
        <div>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px"}}>
                <h2>Lista de usuarios</h2>
                <Button type="primary" text="+ Nuevo Usuario" action={() => navigate("/create")} />
            </div>

            <table className="users-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Usuario</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user)=>{
                            return (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name.firstname} {user.name.lastname}</td>
                                    <td>{user.email}</td>
                                    <td>{user.username}</td>
                                    <td>{user.phone}</td>
                                    <td className="actions-cell">
                                        <Button
                                            type="primary"
                                            text="Ver"
                                            action={() => handleView(user.id)}
                                        />
                                        <Button
                                            type="danger"
                                            text="Borrar"
                                            action={() => handleDelete(user.id, `${user.name.firstname} ${user.name.lastname}`)}
                                        />
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default UserList;
