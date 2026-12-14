
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './Form.css';

function EditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [department, setDepartment] = useState({
    departmentName: '',
    description: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:8080/api/departments/${id}`)
      .then(response => {
        setDepartment({
          departmentName: response.data.departmentName || '',
          description: response.data.description || ''
        });
      })
      .catch(error => {
        console.error('Fetch Department Error:', error);
      });
  }, [id]);

  const handleChange = (e) => {
    setDepartment({
      ...department,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put(
      `http://localhost:8080/api/departments/${id}`,
      department
    )
      .then(() => {
        alert('Department updated successfully!');
        navigate('/departments');
      })
      .catch(error => {
        console.error('Update Department Error:', error.response?.data || error);
        alert('Failed to update department.');
      });
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <div className="form-heading">
          <h1>Edit Department</h1>
          <p>Update the department information below.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Department Name</label>
            <input
              type="text"
              name="departmentName"
              value={department.departmentName}
              onChange={handleChange}
              placeholder="Enter department name"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={department.description}
              onChange={handleChange}
              placeholder="Enter department description"
              rows="5"
              required
            />
          </div>

          <div className="form-buttons">
            <button type="submit" className="form-save-btn">
              Update Department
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

export default EditDepartment;
