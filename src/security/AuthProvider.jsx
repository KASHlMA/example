import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import { loginService } from "../services/api";

function AuthProvider({children}){
    const [session, setSession] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(()=>{
        const session = localStorage.getItem("session")

        if(session){
            setSession(JSON.parse(session))
        }

        setIsLoading(false)

    },[])

    const login = async (username, password)=>{
        const data = await loginService(username, password)
        const sessionData = { token: data.token, username: username }
        setSession(sessionData)
        localStorage.setItem("session", JSON.stringify(sessionData))
        return true
    }

    const logout = () => {
        localStorage.removeItem("session")
        setSession(null)
    }


    return (
        <AuthContext.Provider value={{login, logout, session,
            isLoggedIn: session !== null, isLoading
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;
