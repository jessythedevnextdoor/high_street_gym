import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import router from './router.jsx'
import { AuthenticationProvider } from './features/authentication.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  {/* Wrap the RouterProvider with AuthenticationProvider to ensure all routes have access to authentication context, allowing the router to manage routes based on the current user's status. */}
  <AuthenticationProvider router={router}>
  <RouterProvider router={router} />
  </AuthenticationProvider>
    
  </React.StrictMode>,
)
