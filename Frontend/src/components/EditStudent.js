
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Form.css';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    course: '',
    departmentId: ''
  });

  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/students/${id}`)
      .then(response => {
        setStudent({
          firstName: response.data.firstName || '',
          lastName: response.data.lastName || '',
          email: response.data.email || '',
          phone: response.data.phone || '',
          course: response.data.course || '',
          departmentId: response.data.department?.id || ''
        });
      })
      .catch(error => {
        console.error('GET Student Error:', error.response?.data || error);
      });

    axios.get('http://localhost:8080/api/departments/getalldepartments')
      .then(response => setDepartments(response.data))
      .catch(error => {
        console.error('GET Departments Error:', error);
      });
  }, [id]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedStudent = {
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      phone: student.phone,
      course: student.course
    };

    axios.put(
      `http://localhost:8080/api/students/${id}?departmentid=${student.departmentId}`,
      updatedStudent
    )
      .then(() => {
        alert('Student updated successfully!');
        navigate('/students');
      })
      .catch(error => {
        console.error('PUT Student Error:', error.response?.data || error);
        alert('Failed to update student.');
      });
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-heading">
          <h1>Edit Student</h1>
          <p>Update the student information below.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <div className="form-group">
              <label>First Name</label>
              <input
                name="firstName"
                value={student.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                name="lastName"
                value={student.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={student.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                name="phone"
                value={student.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <input
                name="course"
                value={student.course}
                onChange={handleChange}
                placeholder="Enter course"
                required
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <select
                name="departmentId"
                value={student.departmentId}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                {departments.map(department => (
                  <option key={department.id} value={department.id}>
                    {department.departmentName}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="form-buttons">
            <button type="submit" className="form-save-btn">
              Update Student
            </button>

            <button
              type="button"
              className="form-cancel-btn"
              onClick={() => navigate('/students')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditStudent;
