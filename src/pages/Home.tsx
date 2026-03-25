import "../styles.css";

import { useAuthStore } from "../store/authStore";

function Home() {
  const { token, logout } = useAuthStore();

  return (
    <div className="container">
      <h2>Home</h2>

      <p>Token:</p>
      <p style={{ wordBreak: "break-all" }}>{token}</p>

      <br />

      <button
        onClick={() => {
          logout();
          window.location.href = "/";
          // we are using window.location.href to redirect to the login page
          // after logging out, because the token is removed from the state
          // and localStorage, so the ProtectedRoute component will redirect
          // to the login page, but we need to refresh the page to trigger the redirect,
          // so we are using window.location.href to refresh the page
          // and redirect to the login page.
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Home;
