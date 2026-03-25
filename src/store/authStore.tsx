/**
 //create is a function from the zustand library that creates a store.
// It takes a function as an argument that returns an object with the state
// and the actions to update the state.
// In this case, the state is the token and the actions are setToken and logout.
// token is a string that can be null if the user is not logged in
// setToken is a function that takes a string as an argument and returns void
// logout is a function that takes no arguments and returns void

//AuthState is a type that contains the token,
// setToken is a function that sets the token, and
//  logout is a function that logs out the user

// setToken is a function that sets the token in localStorage and in the state,
  // localStorage.getItem("token") is used to get the token from localStorage
  // when the app is loaded, so that the user doesn't have to log in again after
  // refreshing the page.
  // localStorage is used to persist the token even after the page is refreshed, and
  // set is used to update the state with the new token

    //set is a function that updates the state of the store. It takes an object as an argument
    // that contains the token, setToken, and logout functions.





 */

import { create } from "zustand";

type AuthState = {
  token: string | null;
  setToken: (t: string) => void; // t is the token that we want to set
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem("token"),

  setToken: (t) => {
    localStorage.setItem("token", t);
    set({ token: t });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null });
  },
}));
