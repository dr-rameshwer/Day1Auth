/**
 * in this file we are creating a protected route component that will check if the
 * user is authenticated or not, if not then it will redirect to the
 * login page, if yes then it will render the children components
 * Navigate is a component from react-router-dom that is used to redirect to another page
 * useAuthStore is a custom hook that we created to manage the authentication state of the user
 * token is the authentication token that we get from the server after logging in, and we store it in the state and in localStorage
 * if the token is not present, then we redirect to the login page, otherwise we render the children components
 * children is the component that we want to render if the user is authenticated, in this case it will be the Home component
 */

import { Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";

function ProtectedRoute({ children }: any) {
  const token = useAuthStore((s) => s.token);

  if (!token) return <Navigate to="/" />;

  return children;
}

export default ProtectedRoute;
