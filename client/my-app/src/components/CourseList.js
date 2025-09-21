import React, { useEffect, useState } from "react";
import axios from "axios";

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({ title: "", description: "" });
  const [editingCourse, setEditingCourse] = useState(null);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/courses");
      setCourses(res.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (editingCourse) {
      setEditingCourse({ ...editingCourse, [name]: value });
    } else {
      setNewCourse({ ...newCourse, [name]: value });
    }
  };

  const addCourse = async () => {
    try {
      await axios.post("http://localhost:5000/courses", newCourse);
      setNewCourse({ title: "", description: "" });
      fetchCourses();
    } catch (err) {
      console.error("Error adding course:", err);
    }
  };

  const updateCourse = async () => {
    try {
      await axios.put(
        `http://localhost:5000/courses/${editingCourse.id}`,
        editingCourse
      );
      setEditingCourse(null);
      fetchCourses();
    } catch (err) {
      console.error("Error updating course:", err);
    }
  };

  const deleteCourse = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/courses/${id}`);
      fetchCourses();
    } catch (err) {
      console.error("Error deleting course:", err);
    }
  };

  return (
    <div>
      <h2>Courses</h2>
      <div>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={editingCourse ? editingCourse.title : newCourse.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={
            editingCourse ? editingCourse.description : newCourse.description
          }
          onChange={handleChange}
        />
        {editingCourse ? (
          <button onClick={updateCourse}>Update Course</button>
        ) : (
          <button onClick={addCourse}>Add Course</button>
        )}
        {editingCourse && (
          <button onClick={() => setEditingCourse(null)}>Cancel</button>
        )}
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>{course.id}</td>
              <td>{course.title}</td>
              <td>{course.description}</td>
              <td>
                <button onClick={() => setEditingCourse(course)}>Edit</button>
                <button onClick={() => deleteCourse(course.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseList;
