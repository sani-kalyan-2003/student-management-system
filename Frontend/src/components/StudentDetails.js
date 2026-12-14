
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './StudentDetails.css';

function StudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:8080/api/students/${id}`)
      .then(response => {
        setStudent(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Student Details Error:', error);
        setError('Unable to load student details.');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="student-details-page">Loading student details...</div>;
  }

  if (error || !student) {
    return (
      <div className="student-details-page">
        <p className="details-error">{error || 'Student not found.'}</p>
        <button onClick={() => navigate('/students')}>Back to Students</button>
      </div>
    );
  }

  return (
    <div className="student-details-page">

      <div className="details-heading">
        <div>
          <h1>Student Details</h1>
          <p>Complete information about the student.</p>
        </div>

        <button
          className="details-back-btn"
          onClick={() => navigate('/students')}
        >
          Back to Students
        </button>
      </div>

      <div className="student-profile-card">

        <div className="student-profile-header">
          <div className="student-avatar">
            {student.firstName?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{student.firstName} {student.lastName}</h2>
            <p>Student ID: #{student.id}</p>
          </div>
        </div>

        <div className="student-information">
          <h3>Personal Information</h3>

          <div className="details-grid">

            <div className="details-item">
              <span>First Name</span>
              <strong>{student.firstName || 'N/A'}</strong>
            </div>

            <div className="details-item">
              <span>Last Name</span>
              <strong>{student.lastName || 'N/A'}</strong>
            </div>

            <div className="details-item">
              <span>Email Address</span>
              <strong>{student.email || 'N/A'}</strong>
            </div>

            <div className="details-item">
              <span>Phone Number</span>
              <strong>{student.phone || 'N/A'}</strong>
            </div>

          </div>

          <h3>Academic Information</h3>

          <div className="details-grid">

            <div className="details-item">
              <span>Course</span>
              <strong>{student.course || 'N/A'}</strong>
            </div>

            <div className="details-item">
              <span>Department</span>
              <strong>
                {student.department?.departmentName || 'N/A'}
              </strong>
            </div>

            <div className="details-item">
              <span>Department ID</span>
              <strong>{student.department?.id || 'N/A'}</strong>
            </div>

          </div>
        </div>

        <div className="details-actions">
          <button
            className="details-edit-btn"
            onClick={() => navigate(`/edit-student/${student.id}`)}
          >
            Edit Student
          </button>
        </div>

      </div>
    </div>
  );
}

export default StudentDetails;
