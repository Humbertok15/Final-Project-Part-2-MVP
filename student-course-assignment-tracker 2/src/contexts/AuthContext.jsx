import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const AuthContext = createContext(null);

const USER_KEY = 'student-tracker-user';
const TOKEN_KEY = 'student-tracker-token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem(USER_KEY)) || null
  );

  const [token, setToken] = useState(
    localStorage.getItem(TOKEN_KEY) || null
  );

  useEffect(() => {
    if (user)
      localStorage.setItem(
        USER_KEY,
        JSON.stringify(user)
      );
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  function createToken(email) {
    return btoa(
      JSON.stringify({
        email,
        exp: Date.now() + 3600000
      })
    );
  }

  function login({ name, email }) {
    const jwt = createToken(email);

    localStorage.setItem(TOKEN_KEY, jwt);

    setToken(jwt);

    setUser({
      name,
      email,
      role: 'Student'
    });
  }

  function logout() {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);

    setUser(null);
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
