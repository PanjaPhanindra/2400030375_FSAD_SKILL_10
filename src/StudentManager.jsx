import React, { useState } from "react";

function StudentManager() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", course: "CSE" },
    { id: 2, name: "Anjali", course: "ECE" },
    { id: 3, name: "Kiran", course: "IT" },
    { id: 4, name: "Priya", course: "MECH" },
    { id: 5, name: "Arjun", course: "EEE" }
  ]);

  const [newStudent, setNewStudent] = useState({
    id: "",
    name: "",
    course: ""
  });

  const handleChange = (e) => {
    setNewStudent({
      ...newStudent,
      [e.target.name]: e.target.value
    });
  };

  const addStudent = () => {
    if (newStudent.id && newStudent.name && newStudent.course) {
      setStudents([...students, newStudent]);
      setNewStudent({ id: "", name: "", course: "" });
    }
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>

      <h2>Student Manager</h2>

      <input
        type="text"
        name="id"
        placeholder="Enter ID"
        value={newStudent.id}
        onChange={handleChange}
        style={{ margin: "5px", padding: "5px" }}
      />

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={newStudent.name}
        onChange={handleChange}
        style={{ margin: "5px", padding: "5px" }}
      />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={newStudent.course}
        onChange={handleChange}
        style={{ margin: "5px", padding: "5px" }}
      />

      <button onClick={addStudent} style={{ margin: "5px", padding: "5px 10px" }}>
        Add Student
      </button>

      <h3>Student List</h3>

      {students.length === 0 ? (
        <p>No students available</p>
      ) : (

        <table
          border="1"
          cellPadding="10"
          style={{
            margin: "auto",
            borderCollapse: "collapse",
            marginTop: "20px"
          }}
        >

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>
                  <button onClick={() => deleteStudent(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      )}

    </div>
  );
}

export default StudentManager;