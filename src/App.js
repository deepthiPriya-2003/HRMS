import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import RegisterOrg from "./pages/RegisterOrg";
import Employees from "./pages/Employees";
import Teams from "./pages/Teams";

function NavigationButtons() {
  const navigate = useNavigate();

  return (
    <div style={{ margin: "20px", display: "flex", gap: "10px" }}>
      <button onClick={() => navigate("/")}>Login</button>
      <button onClick={() => navigate("/register-org")}>Register Org</button>
      <button onClick={() => navigate("/employees")}>Employees</button>
      <button onClick={() => navigate("/teams")}>Teams</button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NavigationButtons />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register-org" element={<RegisterOrg />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/teams" element={<Teams />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


