import { Outlet ,Navigate } from 'react-router-dom'
import { AuthContext } from './context/AuthContext'
import { useContext } from 'react'

function ProtectedRoutes() {
    const { currentUser, isLoading } = useContext(AuthContext);
    if (isLoading) {
        return <div className="container py-5 text-center">Verifying access...</div>;
    }

  return (
    !!currentUser ? <Outlet /> : <Navigate to="/login" replace />
  )
}

export default ProtectedRoutes