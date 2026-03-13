const BASE_URL = 'https://fakestoreapi.com'

export const loginService = async (username, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    })
    if (!res.ok) throw new Error('Credenciales inválidas')
    return res.json()
}

export const getAllUsers = async () => {
    const res = await fetch(`${BASE_URL}/users`)
    if (!res.ok) throw new Error('Error al obtener usuarios')
    return res.json()
}

export const getUserById = async (id) => {
    const res = await fetch(`${BASE_URL}/users/${id}`)
    if (!res.ok) throw new Error('Usuario no encontrado')
    return res.json()
}

export const createUser = async (userData) => {
    const res = await fetch(`${BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    })
    if (!res.ok) throw new Error('Error al crear usuario')
    return res.json()
}

export const deleteUser = async (id) => {
    const res = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'DELETE'
    })
    if (!res.ok) throw new Error('Error al eliminar usuario')
    return res.json()
}
