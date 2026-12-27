import { Link } from "react-router-dom";

export const students = [
  {
    id: "1",
    name: "Suraj Goswami",
    course: "MERN Stack",
    age: 21,
    email: "suraj@example.com",
  },
  {
    id: "2",
    name: "Nyra Sharma",
    course: "React",
    age: 22,
    email: "nyra@example.com",
  },
  {
    id: "3",
    name: "Rahul Kumar",
    course: "JavaScript",
    age: 20,
    email: "rahul@example.com",
  },
];
export default function StudentList() {
  return (
    <div>
      <h3>Students</h3>
      {students.map((student) => (
        <div className="card" key={student.id}>
          <b>{student.name}</b> — {student.course}
          <Link className="student-link" to={`/students/${student.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
