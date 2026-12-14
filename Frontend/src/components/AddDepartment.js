
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Form.css';

function AddDepartment() {
  const navigate = useNavigate();

  const [department, setDepartment] = useState({
    departmentName: '',
    description: ''
  });

  const handleChange = (e) => {
    setDepartment({
      ...department,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(
      'http://localhost:8080/api/departments/adddepartment',
      department
    )
      .then(() => {
        alert('Department added successfully!');
        navigate('/departments');
      })
      .catch(error => {
        console.error('Add Department Error:', error.response?.data || error);
        alert('Failed to add department.');
      });
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-heading">
          <h1>Add Department</h1>
          <p>Enter the department information below.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Department Name</label>
            <input
              type="text"
              name="departmentName"
              placeholder="Enter department name"
              value={department.departmentName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter department description"
              value={department.description}
              onChange={handleChange}
              rows="5"
              required
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="form-save-btn">
              Save Department
            </button>

            <button
              type="button"
              className="form-cancel-btn"
              onClick={() => navigate('/departments')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDepartment;
