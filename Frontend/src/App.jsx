import React from 'react'
import "./features/shared/styles/global.scss"
import Register from './features/auth/pages/Register'
import Login from './features/auth/pages/Login'
import { RouterProvider } from 'react-router'
import router from './app.routes'

const App = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App