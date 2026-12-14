
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Form.css';

function AddStudent() {
  const initialStudent = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    course: '',
    departmentId: ''
  };

  const [student, setStudent] = useState(initialStudent);
  const [departments, setDepartments] = useState([]);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:8080/api/departments/getalldepartments')
      .then(response => setDepartments(response.data))
      .catch(error => {
        console.error('Department Error:', error);
        setMessage('Unable to load departments.');
        setMessageType('error');
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ''
    });

    setMessage('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!student.firstName.trim()) {
      newErrors.firstName = 'First name is required.';
    } else if (!/^[A-Za-z\s'-]+$/.test(student.firstName.trim())) {
      newErrors.firstName = 'Enter a valid first name.';
    }

    if (!student.lastName.trim()) {
      newErrors.lastName = 'Last name is required.';
    } else if (!/^[A-Za-z\s'-]+$/.test(student.lastName.trim())) {
      newErrors.lastName = 'Enter a valid last name.';
    }

    if (!student.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email.trim())) {
      newErrors.email = 'Enter a valid email address.';
    }

    if (!student.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(student.phone.trim())) {
      newErrors.phone = 'Phone number must contain exactly 10 digits.';
    }

    if (!student.course.trim()) {
      newErrors.course = 'Course is required.';
    }

    if (!student.departmentId) {
      newErrors.departmentId = 'Please select a department.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const studentData = {
        ...student,
        firstName: student.firstName.trim(),
        lastName: student.lastName.trim(),
        email: student.email.trim(),
        phone: student.phone.trim(),
        course: student.course.trim()
      };

      await axios.post(
        `http://localhost:8080/api/students/addstudent/${student.departmentId}`,
        studentData
      );

      setMessage('Student added successfully!');
      setMessageType('success');
      setStudent(initialStudent);
      setErrors({});

    } catch (error) {
      console.error('Add Student Error:', error.response?.data || error);

      setMessage(
        error.response?.data?.message ||
        'Failed to add student. Please try again.'
      );
      setMessageType('error');

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">

        <div className="form-heading">
          <h1>Add Student</h1>
          <p>Enter the student details below.</p>
        </div>

        {message && (
          <div className={`form-message ${messageType}`} role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">

            <div className="form-group">
              <label>First Name</label>
              <input
                name="firstName"
                value={student.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
              />
              {errors.firstName && (
                <small className="field-error">{errors.firstName}</small>
              )}
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                name="lastName"
                value={student.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
              />
              {errors.lastName && (
                <small className="field-error">{errors.lastName}</small>
              )}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={student.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />
              {errors.email && (
                <small className="field-error">{errors.email}</small>
              )}
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={student.phone}
                onChange={handleChange}
                placeholder="Enter 10-digit phone number"
                maxLength={10}
              />
              {errors.phone && (
                <small className="field-error">{errors.phone}</small>
              )}
            </div>

            <div className="form-group">
              <label>Course</label>
              <input
                name="course"
                value={student.course}
                onChange={handleChange}
                placeholder="Enter course"
              />
              {errors.course && (
                <small className="field-error">{errors.course}</small>
              )}
            </div>

            <div className="form-group">
              <label>Department</label>
              <select
                name="departmentId"
                value={student.departmentId}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                {departments.map(department => (
                  <option key={department.id} value={department.id}>
                    {department.departmentName}
                  </option>
                ))}
              </select>
              {errors.departmentId && (
                <small className="field-error">{errors.departmentId}</small>
              )}
            </div>

          </div>

          <div className="form-buttons">
            <button
              type="submit"
              className="form-save-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Saving...' : 'Save Student'}
            </button>

            <button
              type="button"
              className="form-cancel-btn"
              onClick={() => window.history.back()}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

export default AddStudent;
