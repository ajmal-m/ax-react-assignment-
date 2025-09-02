import { Routes, Route } from "react-router-dom";
import SignUpPage from "./pages/signup";
import LoginPage from "./pages/login";

// #016b5e   #bfdad6



function App() {
  return (
    <>
        <Routes>
          <Route path="/"  element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />

        </Routes>
    </>
  );
}

export default App;
