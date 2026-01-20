
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Student from "./pages/student/Dashboard.jsx";
import Professor from "./pages/professor/Dashboard.jsx";
import Admin from "./pages/admin/Dashboard.jsx";
export default function App(){
  const user=JSON.parse(localStorage.getItem("user"));
  if(!user) return <Login/>;
  return (
    <BrowserRouter>
      <Routes>
        {user.role==="student" && <Route path="*" element={<Student/>}/>}
        {user.role==="professor" && <Route path="*" element={<Professor/>}/>}
        {user.role==="admin" && <Route path="*" element={<Admin/>}/>}
      </Routes>
    </BrowserRouter>
  );
}
