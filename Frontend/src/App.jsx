import React, { useEffect } from 'react'
import "./features/shared/styles/global.scss"
import Register from './features/auth/pages/Register'
import Login from './features/auth/pages/Login'
import { RouterProvider } from 'react-router'
import router from './app.routes'
import { ToastContainer } from 'react-toastify';
import { useAuth } from './features/auth/hooks/useAuth'


const App = () => {
  const {handleGetMe} = useAuth()


  useEffect(()=>{
    handleGetMe()
  }, [])
  return (
    <div>
      <RouterProvider router={router} />
      <ToastContainer/>
    </div>
  )
}

export default App