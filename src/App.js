import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentDashboard from "./StudentDashboard";
import Courses from "./Courses";
import Marks from "./Marks";
import Notifications from "./Notifications";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentDashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/marks" element={<Marks />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
