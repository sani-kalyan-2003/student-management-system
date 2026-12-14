
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/students/getallstudents')
      .then(response => setStudents(response.data))
      .catch(error => console.error('Student Error:', error));

    axios.get('http://localhost:8080/api/departments/getalldepartments')
      .then(response => setDepartments(response.data))
      .catch(error => console.error('Department Error:', error));
  }, []);

  const recentStudents = [...students]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  const totalCourses = new Set(
    students.map(student => student.course).filter(Boolean)
  ).size;

  return (
    <div className="dashboard">

      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's an overview of your student management system.</p>
        </div>
      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card students-card">
          <div className="card-icon">👨‍🎓</div>
          <div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>
        </div>

        <div className="dashboard-card departments-card">
          <div className="card-icon">🏢</div>
          <div>
            <p>Total Departments</p>
            <h2>{departments.length}</h2>
          </div>
        </div>

        <div className="dashboard-card courses-card">
          <div className="card-icon">📚</div>
          <div>
            <p>Total Courses</p>
            <h2>{totalCourses}</h2>
          </div>
        </div>

        <div className="dashboard-card recent-card">
          <div className="card-icon">🆕</div>
          <div>
            <p>Recent Students</p>
            <h2>{recentStudents.length}</h2>
          </div>
        </div>

      </div>

      <div className="recent-students-section">
        <div className="section-heading">
          <div>
            <h2>Recent Students</h2>
            <p>Latest students added to the system</p>
          </div>
        </div>

        <div className="dashboard-table-container">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Department</th>
              </tr>
            </thead>

            <tbody>
              {recentStudents.length > 0 ? (
                recentStudents.map(student => (
                  <tr key={student.id}>
                    <td>#{student.id}</td>
                    <td className="student-name">
                      {student.firstName} {student.lastName}
                    </td>
                    <td>{student.email}</td>
                    <td>{student.course || 'N/A'}</td>
                    <td>
                      {student.department?.departmentName || 'N/A'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No students available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
