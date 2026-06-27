import { createContext } from "react";

const AuthContext = createContext({
  hasToken: false,
  setHasToken: () => {},
});

export default AuthContext;
