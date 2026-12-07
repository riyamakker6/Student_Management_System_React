import { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("Java");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !age || Number(age) <= 0) {
      alert("Please enter valid student details");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      age: age,
      course: course
    };

    setStudents([...students, newStudent]);

    setName("");
    setAge("");
    setCourse("Java");
  };

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit}>

        <h2>Add New Student</h2>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="Java">Java</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
        </select>

        <button type="submit">Add Student</button>

      </form>

      <h2>Student List ({students.length})</h2>

      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          age={student.age}
          course={student.course}
        />
      ))}

      {students.length === 0 && (
        <p>No students added yet!</p>
      )}

    </div>
  );
}

export default App;

