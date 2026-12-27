import { Link, useNavigate, useParams } from "react-router-dom";
import { students } from "./StudentList";

export default function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((item) => item.id === id);
  if (!student)
    return (
      <div>
        <h3>Student Not Found</h3>
        <button onClick={() => navigate("/students")}>Back to Students</button>
      </div>
    );
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Course: {student.course}</p>
      <p>Age: {student.age}</p>
      <p>Email: {student.email}</p>
      <button onClick={() => navigate("/students")}>Back</button>
    </div>
  );
}
