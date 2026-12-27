import { Navigate, Route, Routes } from "react-router-dom";
import StudentList from "./StudentList";
import StudentDetails from "./StudentDetails";
import NotFound from "./NotFound";
import "./StudentRouting.css";

export default function StudentRouting() {
  return (
    <section>
      <h2>Dynamic Routing and Student Details</h2>
      <Routes>
        <Route path="/" element={<Navigate to="/students" replace />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </section>
  );
}