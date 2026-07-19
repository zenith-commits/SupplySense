import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const DEMO_USER = {
  name: "Admin",
  email: "admin@supplysense.ai",
  password: "admin123",
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("demoUser")) {
      localStorage.setItem("demoUser", JSON.stringify(DEMO_USER));
    }

    const logged = localStorage.getItem("loggedIn");

    if (logged === "true") {
      const stored = JSON.parse(localStorage.getItem("currentUser"));
      if (stored) setUser(stored);
    }

    setLoading(false);
  }, []);

  const signup = ({ name, email, password }) => {
    const newUser = { name, email, password };

    localStorage.setItem("demoUser", JSON.stringify(newUser));
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    localStorage.setItem("loggedIn", "true");

    setUser(newUser);
  };

  const login = (email, password) => {
    const stored = JSON.parse(localStorage.getItem("demoUser"));

    if (
      stored &&
      stored.email === email &&
      stored.password === password
    ) {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(stored));
      setUser(stored);

      return {
        success: true,
      };
    }

    return {
      success: false,
      message: "Invalid email or password.",
    };
  };

  const logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);