import React, { createContext, useContext, useState } from "react";

// 1. Create the context
const AppContext = createContext();

// 2. Custom hook for easy access
export const useAppContext = () => useContext(AppContext);

// 3. Provider component
export const AppProvider = ({ children }) => {
    // Example global props
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState("light");

    const value = {
        user,
        setUser,
        theme,
        setTheme,
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
