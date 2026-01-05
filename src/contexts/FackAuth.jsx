import { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
const FackAuthcontext = createContext();
const FAKE_USER = {
  name: 'Jack',
  email: 'jack@example.com',
  password: 'qwerty',
  avatar: 'https://i.pravatar.cc/100?u=zz',
};

export default function FackAuthProvider({ children }) {
  const [user, setUser] = useState(FAKE_USER);
  const navigate = useNavigate();

  const [isAuthanticated, setIsAuthanticated] = useState(false);
  function login(user) {
    if (user.email == FAKE_USER.email && user.password == FAKE_USER.password) {
      setUser(FAKE_USER);
      setIsAuthanticated(true);
      navigate('/app', { replace: true });
    }
  }
  function logout() {
    setUser(null);
    setIsAuthanticated(false);
    navigate('/');
  }

  useEffect(() => {}, []);
  return <FackAuthcontext.Provider value={{ login, logout, user, isAuthanticated }}>{children}</FackAuthcontext.Provider>;
}

export const useFeckAuth = () => {
  const context = useContext(FackAuthcontext);
  if (!context) throw new Error('you use hook out of scop ');
  return context;
};
