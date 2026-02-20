import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(
    localStorage.getItem("currentEmail")
      ? { email: localStorage.getItem("currentEmail") }
      : null,
  );

  function signup(email, password) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u) => u.email === email)) {
      return { success: false, error: "ایمیل در سیستم موجود است." };
    }
    const newUser = {
      email,
      password,
    };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentEmail", email);

    setUser({ email });
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (!users.find((u) => u.email === email && u.password === password)) {
      return { success: false, error: "ایمیل یا رمز عبور اشتباه است." };
    }

    setUser({ email });
    localStorage.setItem("currentEmail", email);
    return { success: true };
  }

  function logout() {
    localStorage.removeItem("currentEmail");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signup, user, logout, login }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  return context;
}
