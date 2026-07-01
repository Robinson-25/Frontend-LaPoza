import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );

    const loginUser = (accessToken, refreshToken, userData) => {

        localStorage.setItem(
            "token",
            accessToken
        );

        localStorage.setItem(
            "refresh",
            refreshToken
        );

        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setToken(accessToken);

        setUser(userData);

    };

    const logoutUser = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("refresh");

        localStorage.removeItem("user");

        setToken(null);

        setUser(null);

    };

    return (

        <AuthContext.Provider
            value={{
                token,
                user,
                loginUser,
                logoutUser
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}