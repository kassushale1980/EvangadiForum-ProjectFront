// import { Routes, Route, Navigate, useLocation } from "react-router-dom";
// import { createContext, useState, useEffect } from "react";
// import axios from "./axios/axios";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import AskQuestion from "./pages/AskQuestion";
// import QuestionDetail from "./pages/QuestionDetail";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import EditQuestion from "./pages/EditQuestion";
// import HowitWork from "./pages/HowitWork";

// // Create global context for user
// export const AppState = createContext();

// function App() {
//   const [user, setUser] = useState(null); // logged-in user
//   const location = useLocation();

//   // Check token and fetch user info
//   useEffect(() => {
//     const token = localStorage.getItem("auth-token");
//     if (!token) {
//       setUser(null);
//       return;
//     }

//     axios
//       .get("/users/check", {
//         headers: { Authorization: "Bearer " + token },
//       })
//       .then((res) => setUser({ username: res.data.username, userid: res.data.userid }))
//       .catch(() => {
//         localStorage.removeItem("auth-token");
//         setUser(null);
//       });
//   }, [location.pathname]);

//   // Protect routes
//   const token = localStorage.getItem("auth-token");
//   if (
//     !token &&
//     location.pathname !== "/login" &&
//     location.pathname !== "/register" &&
//     location.pathname !== "/HowitWork"
//   ) {
//     return <Navigate to="/login" replace />;
//   }

//   return (
//     <AppState.Provider value={{ user, setUser }}>
//       <div className="d-flex flex-column min-vh-100">
//         <Header />
//         <main className="flex-fill container my-4">
//           <Routes>
//             <Route path="/" element={<Home />} /> {/* Home page */}
//             <Route path="/ask-question" element={<AskQuestion />} /> {/* Ask Question page */}
//             <Route path="/question/:id" element={<QuestionDetail />} /> {/* Question Detail page */}
//             <Route path="/login" element={<Login />} /> {/* Login page */}
//             <Route path="/register" element={<Register />} /> {/* Register page */}
//             <Route path="/edit-question/:id" element={<EditQuestion />} /> {/* Edit Question page */}
//             <Route path="/HowitWork" element={<HowitWork />} /> {/* How It Works page */}
//             <Route path="*" element={<Navigate to="/" replace />} /> {/* Fallback redirect */}
//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </AppState.Provider>
//   );
// }

// export default App;


import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { createContext, useState, useEffect } from "react";
import axios from "./axios/axios";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AskQuestion from "./pages/AskQuestion";
import QuestionDetail from "./pages/QuestionDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EditQuestion from "./pages/EditQuestion";
import HowitWork from "./pages/HowitWork";

// Create global context for user
export const AppState = createContext();

function App() {
  const [user, setUser] = useState(null); // track logged-in user
  const location = useLocation(); // get current route

  // Check user token and fetch user data
  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    if (!token) {
      setUser(null);
      return;
    }

    // Using axios instance which already sends token
    axios.get("/users/check")
      .then(res => setUser({ username: res.data.username, userid: res.data.userid }))
      .catch(() => {
        localStorage.removeItem("auth-token");
        setUser(null);
      });
  }, [location.pathname]);

  // Redirect to login if no token and not on public routes
  const token = localStorage.getItem("auth-token");
  const publicPaths = ["/login", "/register", "/HowitWork"];
  if (!token && !publicPaths.includes(location.pathname)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppState.Provider value={{ user, setUser }}>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-fill container my-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ask-question" element={<AskQuestion />} />
            <Route path="/question/:id" element={<QuestionDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/edit-question/:id" element={<EditQuestion />} />
            <Route path="/HowitWork" element={<HowitWork />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AppState.Provider>
  );
}

export default App;
