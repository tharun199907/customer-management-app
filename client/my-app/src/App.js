import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import CustomerList from "./components/CustomerList";
import StudentList from "./components/StudentList";
import CourseList from "./components/CourseList";
import EnrollmentList from "./components/EnrollmentList";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>Customer Management App</h1>

        {/* Navigation Menu */}
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/customers" style={{ marginRight: "15px" }}>
            Customers
          </Link>
          <Link to="/students" style={{ marginRight: "15px" }}>
            Students
          </Link>
          <Link to="/courses" style={{ marginRight: "15px" }}>
            Courses
          </Link>
          <Link to="/enrollments">Enrollments</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<h2>Welcome! Select a section above.</h2>} />
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/courses" element={<CourseList />} />
          <Route path="/enrollments" element={<EnrollmentList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
