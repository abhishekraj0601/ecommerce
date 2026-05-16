import React from 'react'
import { createContext, useState, useEffect } from 'react'
import axios from 'axios'
const API_URL = import.meta.env.VITE_API_URL

const AuthContext = createContext();
const AuthContextProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
   
    const fetchUser = async () => {
        try {
            const res = await axios.get(`${API_URL}/current-user`, { withCredentials: true });
            setCurrentUser(res.data.user);
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        fetchUser();
    }, []);
    const updateUser = (user) => {
        setCurrentUser(user);
    };
    const logout = () => {
        axios.get(`${API_URL}/logout`, { withCredentials: true })
            .then((res) => {
                setCurrentUser(null);
            })
            .catch((err) => {
                console.log(err);
            })
    };
  



    return (
        <AuthContext.Provider value={{ currentUser, updateUser, logout, isLoading  }}>
            {children}
        </AuthContext.Provider>
    )
}
export { AuthContextProvider, AuthContext };
