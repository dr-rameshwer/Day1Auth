/**
 * In this file we are importing all the components that we need to render the app
 * BrowserRouter is a component from react-router-dom that is used to wrap the entire app and provide routing functionality
 * Routes is a component from react-router-dom that is used to define the routes for the app
 * Route is a component from react-router-dom that is used to define a single route for the app, it takes a path and an element as props
 * Toaster is a component from react-hot-toast that is used to show toast notifications in the app
 * Login is a component that we created for the login page
 * Signup is a component that we created for the signup page
 * Home is a component that we created for the home page, which is a protected route
 * ProtectedRoute is a component that we created to protect the home route, it checks if the user is authenticated or not, 
 * if not then it redirects to the login page, if yes then it renders the home component  
 *  Toaster is used to show toast notifications in the app, it is placed at the top level of the app so that it can be used in any component
 * BrowserRouter is used to wrap the entire app so that we can use routing functionality in any component
 * Routes is used to define the routes for the app, it is placed inside the BrowserRouter component
 * Route is used to define a single route for the app, it takes a path and an element as props, it is placed inside the Routes component
 *  <ProtectedRoute>
      <Home />
    </ProtectedRoute>
    is used to protect the home route, it checks if the user is authenticated or not, 
    if not then it redirects to the login page, if yes then it renders the home component
 */

import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import Signup from "./pages/Signup";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster position="top-right" />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
