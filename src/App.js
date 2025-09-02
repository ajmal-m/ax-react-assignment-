import { Routes, Route } from "react-router-dom";
import AuthLayout from "./layout/authLayout";
import LoginPage from "./pages/login";

// #016b5e   #bfdad6



function App() {
  return (
    <>
        <Routes>
          <Route path="/" element={<AuthLayout/>} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
    </>
  );
}

export default App;
