
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Departments.css';

function Departments() {
  const [departments, setDepartments] = useState([]);

  const fetchDepartments = () => {
    axios.get('http://localhost:8080/api/departments/getalldepartments')
      .then(response => {
        setDepartments(response.data);
      })
      .catch(error => {
        console.error('Error fetching departments:', error);
      });
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      axios.delete(`http://localhost:8080/api/departments/${id}`)
        .then(() => {
          alert('Department deleted successfully!');
          fetchDepartments();
        })
        .catch(error => {
          console.error('Delete Error:', error.response?.data || error);
          alert('Failed to delete department.');
        });
    }
  };

  return (
    <div className="departments">

      <div className="departments-heading">
        <div>
          <h1>Departments Management</h1>
          <p>Manage and organize your institution's departments.</p>
        </div>

        <Link to="/add-department" className="add-department-btn">
          + Add Department
        </Link>
      </div>

      <div className="departments-content">

        <div className="department-summary">
          <div>
            <span className="department-summary-label">Total Departments</span>
            <h2>{departments.length}</h2>
          </div>
          <div className="department-summary-icon">🏢</div>
        </div>

        <div className="departments-table-container">
          <table className="departments-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Department Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {departments.length > 0 ? (
                departments.map(department => (
                  <tr key={department.id}>
                    <td>#{department.id}</td>
                    <td className="department-primary">
                      {department.departmentName}
                    </td>
                    <td>{department.description || 'N/A'}</td>
                    <td className="department-actions">
                      <Link
                        to={`/edit-department/${department.id}`}
                        className="department-edit-btn"
                      >
                        Edit
                      </Link>

                      <button
                        className="department-delete-btn"
                        onClick={() => handleDelete(department.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="no-departments">
                    No departments available. Add your first department.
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

export default Departments;
