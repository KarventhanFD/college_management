import React, { useState } from "react";

function App() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, password }),
      });
      if (!res.ok) throw new Error("Invalid login");
      const data = await res.json();
      setStudent(data);
      setError("");
    } catch (err) {
      setError("Invalid Student ID or Password");
    }
  };

  if (student) {
    return (
      <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "sans-serif" }}>
        <h2>🎓 Student Profile</h2>
        <img
          src={student.imageUrl}
          alt="Student"
          style={{ width: "150px", borderRadius: "50%", margin: "10px 0" }}
        />
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Student ID:</strong> {student.studentId}</p>
        <p><strong>Grade:</strong> {student.grade}</p>
        <p><strong>Age:</strong> {student.age}</p>
        <p><strong>Area of Interest:</strong> {student.areaOfInterest}</p>
        <button onClick={() => setStudent(null)}>Logout</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", fontFamily: "sans-serif" }}>
      <h2>🔐 Student Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default App;
