import { createContext, useContext, useEffect, useState } from "react";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const USERS_KEY = "fitcheck_users_v1";
const SESSION_KEY = "fitcheck_session_v1";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => loadFromStorage(USERS_KEY, []));
  const [currentUser, setCurrentUser] = useState(() => loadFromStorage(SESSION_KEY, null));

  useEffect(() => {
    saveToStorage(USERS_KEY, users);
  }, [users]);

  useEffect(() => {
    saveToStorage(SESSION_KEY, currentUser);
  }, [currentUser]);

  function register({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: normalizedEmail,
      password
    };

    setUsers((prev) => [...prev, newUser]);
    const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
    setCurrentUser(sessionUser);
    return { ok: true };
  }

  function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );
    if (!found) {
      return { ok: false, error: "Invalid email or password." };
    }

    const sessionUser = { id: found.id, name: found.name, email: found.email };
    setCurrentUser(sessionUser);
    return { ok: true };
  }

  function logout() {
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
