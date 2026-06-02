import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext =
  createContext();

export const AuthProvider =
  ({ children }) => {

    let storedUser = null;

    try {

      const userData =
        localStorage.getItem(
          "user"
        );

      storedUser =
        userData &&
        userData !== "undefined"

          ? JSON.parse(
              userData
            )

          : null;

    } catch (error) {

      console.log(
        "Invalid user data in localStorage"
      );

      localStorage.removeItem(
        "user"
      );

      storedUser = null;

    }

    const [user, setUser] =
      useState(
        storedUser
      );

    /* LOGIN */

    const login =
      (data) => {

        localStorage.setItem(

          "token",

          data.token

        );

        localStorage.setItem(

          "user",

          JSON.stringify(
            data.user
          )

        );

        setUser(
          data.user
        );

      };

    /* LOGOUT */

    const logout =
      () => {

        localStorage.removeItem(
          "token"
        );

        localStorage.removeItem(
          "user"
        );

        setUser(null);

      };

    return (

      <AuthContext.Provider

        value={{

          user,

          login,

          logout,

        }}

      >

        {children}

      </AuthContext.Provider>

    );

  };

export const useAuth =
  () => {

    return useContext(
      AuthContext
    );

  };