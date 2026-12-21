import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../service/workspace";
import { useAppContext } from "../service/contextProvider";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser]       = useState(null);
    const [loading, setLoading] = useState(true);
    const { setUser: setAppUser } = useAppContext();

    useEffect(() => {
        // Called ONCE when the app boots — not on every route change
        api
            .get("/auth/me")
            .then((res) => {
                setUser(res.data.user);
                setAppUser(res.data.user);
            })
            .catch(() => {
                setUser(null);
                setAppUser(null);
            })
            .finally(() => setLoading(false));
    }, [setAppUser]);

    return (
        <AuthContext.Provider value={{ user, loading, setUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
