import axios from "axios";

// axios.create is a interceptor that
// allows us to create a new instance of axios with a custom configuration.
// using axios.create and baseURL set the base URL for all requests
// create in axios use need creaet the baseURL
// export the consstant

const api = axios.create({
  baseURL: "https://backend-ai-d7iv.onrender.com/api",
});

export default api;
