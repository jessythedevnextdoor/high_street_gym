import { createContext, useContext, useEffect, useState } from 'react'
import {
    login as apiLogin,
    logout as apiLogout,
    getByAuthenticationKey
} from "../api/users.js"


export const AuthenticationContext = createContext(null)

export function AuthenticationProvider({ router, children }) {
    const [authenticatedUser, setAuthenticatedUser] = useState(null)

    // Handle case where the user is logged in and the page
    // is reloaded. Check localStorage to see if the authentication_key
    // has been saved there, then attempt to load user by authentication_key
    // to resume client side session. Redirect to root page if failed. 
    useEffect(() => {
        if (authenticatedUser == null) {
            const authentication_key = localStorage.getItem("authentication_key")
            if (authentication_key) {
                getByAuthenticationKey(authentication_key)
                    .then(user => {
                        setAuthenticatedUser(user)
                    })
                    .catch(error => {
                        router.navigate("/")
                    })
            } else {
                router.navigate("/")
            }
        }
    }, [])

    return <AuthenticationContext.Provider value={[authenticatedUser, setAuthenticatedUser]}>
        {children}
    </AuthenticationContext.Provider>
}

// Custom hook - useContext (taps into global variable that has the current authenticated user inside)
export function useAuthentication() {
    const [authenticatedUser, setAuthenticatedUser] = useContext(AuthenticationContext)

    async function login(user_email, user_password) {
        // Clear existing client side user record
        setAuthenticatedUser(null)
        // Attempt login and retrieve user if successful
        return apiLogin(user_email, user_password)
            .then(result => {
                if (result.status == 200) {
                    // Store auth key in case page is reloaded
                    localStorage.setItem("authentication_key", result.authentication_key)
                    // Fetch logged in user from backend
                    return getByAuthenticationKey(result.authentication_key)
                        .then(user => {
                            setAuthenticatedUser(user)
                            return Promise.resolve(result.message)
                        })
                } else {
                    return Promise.reject(result.message)
                }
            }).catch(error => {
                return Promise.reject(error)
            })
    }

    async function logout() {
        localStorage.removeItem("authentication_key")
        if (authenticatedUser) {
            return apiLogout(authenticatedUser.authentication_key)
                .then(result => {
                    setAuthenticatedUser(null)
                    return Promise.resolve(result.message)
                })
        }
    }

    async function refresh() {
        if (authenticatedUser) {
            return getByAuthenticationKey(authenticatedUser.authentication_key)
                .then(user => {
                    setAuthenticatedUser(user)
                    return Promise.resolve("user refreshed")
                })
        } else {
            return Promise.reject("user must be authenticated")
        }
    }

    return [authenticatedUser, login, logout, refresh]
}