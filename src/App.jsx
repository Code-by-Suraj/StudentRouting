import { BrowserRouter } from "react-router-dom";
import StudentRouting from "./components/StudentRouting/StudentRouting";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <header className="app-header">
        <h1>Student Routing</h1>
        <p>Dynamic routing and student detail views with React Router</p>
      </header>
      <main className="page">
        <StudentRouting />
      </main>
    </BrowserRouter>
  );
}
