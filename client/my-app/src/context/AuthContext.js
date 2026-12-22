import { createContext, useContext, useEffect, useState } from "react";
import { api, setAuthToken, clearAuthToken } from "../service/workspace";
import { useAppContext } from "../service/contextProvider";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser]       = useState(null);
    const [loading, setLoading] = useState(true);
    const { setUser: setAppUser } = useAppContext();

    useEffect(() => {
        // Capture token returned by Google OAuth callback via URL hash fragment
        // and immediately remove it from the address bar.
        const hash = window.location.hash || "";
        if (hash.startsWith("#token=")) {
            const rawToken = hash.slice("#token=".length).split("&")[0];
            if (rawToken) {
                setAuthToken(decodeURIComponent(rawToken));
            }
            window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search
            );
        }

        // Load full user profile so name, email, and avatar initial are always populated
        api
            .get("/api/user/me")
            .then((res) => {
                if (res.data?.user) {
                    setUser(res.data.user);
                    setAppUser(res.data.user);
                } else {
                    setUser(null);
                    setAppUser(null);
                }
            })
            .catch(() => {
                clearAuthToken();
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
