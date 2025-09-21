import React, { useEffect, useState } from "react";
import axios from "axios";

const EnrollmentList = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [newEnrollment, setNewEnrollment] = useState({
    student_id: "",
    course_id: "",
  });
  const [editingEnrollment, setEditingEnrollment] = useState(null);

  const fetchEnrollments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/enrollments");
      setEnrollments(res.data);
    } catch (err) {
      console.error("Error fetching enrollments:", err);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (editingEnrollment) {
      setEditingEnrollment({ ...editingEnrollment, [name]: value });
    } else {
      setNewEnrollment({ ...newEnrollment, [name]: value });
    }
  };

  const addEnrollment = async () => {
    try {
      await axios.post("http://localhost:5000/enrollments", newEnrollment);
      setNewEnrollment({ student_id: "", course_id: "" });
      fetchEnrollments();
    } catch (err) {
      console.error("Error adding enrollment:", err);
    }
  };

  const updateEnrollment = async () => {
    try {
      await axios.put(
        `http://localhost:5000/enrollments/${editingEnrollment.id}`,
        editingEnrollment
      );
      setEditingEnrollment(null);
      fetchEnrollments();
    } catch (err) {
      console.error("Error updating enrollment:", err);
    }
  };

  const deleteEnrollment = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/enrollments/${id}`);
      fetchEnrollments();
    } catch (err) {
      console.error("Error deleting enrollment:", err);
    }
  };

  return (
    <div>
      <h2>Enrollments</h2>
      <div>
        <input
          type="number"
          name="student_id"
          placeholder="Student ID"
          value={
            editingEnrollment
              ? editingEnrollment.student_id
              : newEnrollment.student_id
          }
          onChange={handleChange}
        />
        <input
          type="number"
          name="course_id"
          placeholder="Course ID"
          value={
            editingEnrollment
              ? editingEnrollment.course_id
              : newEnrollment.course_id
          }
          onChange={handleChange}
        />
        {editingEnrollment ? (
          <button onClick={updateEnrollment}>Update Enrollment</button>
        ) : (
          <button onClick={addEnrollment}>Add Enrollment</button>
        )}
        {editingEnrollment && (
          <button onClick={() => setEditingEnrollment(null)}>Cancel</button>
        )}
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student ID</th>
            <th>Course ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((enroll) => (
            <tr key={enroll.id}>
              <td>{enroll.id}</td>
              <td>{enroll.student_id}</td>
              <td>{enroll.course_id}</td>
              <td>
                <button onClick={() => setEditingEnrollment(enroll)}>
                  Edit
                </button>
                <button onClick={() => deleteEnrollment(enroll.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EnrollmentList;
