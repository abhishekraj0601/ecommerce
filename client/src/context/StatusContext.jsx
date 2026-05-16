import React, { useCallback } from 'react'
import { createContext ,useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL

const StatusContext = createContext();

const StatusProvider = ({children}) => {
    const [isLoading, setIsLoading] = useState(false);


    return (
        <StatusContext.Provider value={{ isLoading}}>
            {children}
        </StatusContext.Provider>
    )
}

export {StatusContext, StatusProvider}