
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("craftiqueUser");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem("craftiqueUsers") || "[]");
    } catch {
      return [];
    }
  }

  function register(name, email, password) {
    const users = getUsers();

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (item) => item.email === cleanEmail
    );

    if (existingUser) {
      return "This email is already registered.";
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password,
    };

    users.push(newUser);

    localStorage.setItem("craftiqueUsers", JSON.stringify(users));
    localStorage.setItem("craftiqueUser", JSON.stringify(newUser));

    setUser(newUser);

    return "";
  }

  function login(email, password) {
    const users = getUsers();

    const cleanEmail = email.trim().toLowerCase();

    const foundUser = users.find(
      (item) =>
        item.email.trim().toLowerCase() === cleanEmail &&
        item.password === password
    );

    if (!foundUser) {
      return "Incorrect email or password. Please create an account first.";
    }

    localStorage.setItem("craftiqueUser", JSON.stringify(foundUser));
    setUser(foundUser);

    return "";
  }

  function logout() {
    localStorage.removeItem("craftiqueUser");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}