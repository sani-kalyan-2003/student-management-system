
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllStudents } from './Services/StudentServices';
import axios from 'axios';
import './Students.css';

function Students() {
  const [students, setstudents] = useState([]);
  const [search, setSearch] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [studentsPerPage, setStudentsPerPage] = useState(5);

  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    getAllStudents()
      .then(response => setstudents(response.data))
      .catch(error => console.error('Error fetching students:', error));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      axios.delete(`http://localhost:8080/api/students/${id}`)
        .then(() => {
          alert('Student deleted successfully!');
          setstudents(previousStudents =>
            previousStudents.filter(student => student.id !== id)
          );
        })
        .catch(error => {
          console.error('Delete Error:', error.response?.data || error);
          alert('Failed to delete student.');
        });
    }
  };

  const filteredStudents = students.filter(student =>
    (student.firstName || '').toLowerCase().includes(search.toLowerCase()) ||
    (student.lastName || '').toLowerCase().includes(search.toLowerCase()) ||
    (student.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (student.course || '').toLowerCase().includes(search.toLowerCase())
  );

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    let valueA = a[sortField];
    let valueB = b[sortField];

    if (typeof valueA === 'string') {
      valueA = valueA.toLowerCase();
      valueB = (valueB || '').toLowerCase();
    }

    if (valueA < valueB) return sortOrder === 'asc' ? -1 : 1;
    if (valueA > valueB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sortedStudents.length / studentsPerPage);

  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;

  const currentStudents = sortedStudents.slice(
    indexOfFirstStudent,
    indexOfLastStudent
  );

  return (
    <div className="students">

      <div className="students-heading">
        <div>
          <h1>Students Management</h1>
          <p>Manage student records, search and organize information.</p>
        </div>

        <Link to="/add-student" className="add-student-btn">
          + Add Student
        </Link>
      </div>

      <div className="students-content">

        <div className="students-toolbar">

          <input
            className="student-search"
            type="text"
            placeholder="Search name, email or course..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />

          <div className="student-filters">

            <select
              value={studentsPerPage}
              onChange={e => {
                setStudentsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>

            <select
              value={sortField}
              onChange={e => {
                setSortField(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="id">Sort by ID</option>
              <option value="firstName">First Name</option>
              <option value="lastName">Last Name</option>
              <option value="course">Course</option>
            </select>

            <button
              className="sort-btn"
              onClick={() => {
                setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                setCurrentPage(1);
              }}
            >
              {sortOrder === 'asc' ? 'Ascending ↑' : 'Descending ↓'}
            </button>

          </div>
        </div>

        <div className="students-summary">
          Showing {currentStudents.length} of {sortedStudents.length} students
        </div>

        <div className="students-table-container">
          <table className="students-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentStudents.length > 0 ? (
                currentStudents.map(student => (
                  <tr key={student.id}>
                    <td>#{student.id}</td>
                    <td className="student-primary">{student.firstName}</td>
                    <td>{student.lastName}</td>
                    <td>{student.email}</td>
                    <td>{student.course || 'N/A'}</td>
                    <td>{student.department?.departmentName || 'N/A'}</td>

                    <td className="student-actions">

                      <Link
                        to={`/student-details/${student.id}`}
                        className="view-btn"
                      >
                        View
                      </Link>

                      <Link
                        to={`/edit-student/${student.id}`}
                        className="edit-btn"
                      >
                        Edit
                      </Link>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-students">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span>Page {currentPage} of {totalPages || 1}</span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage >= totalPages || totalPages === 0}
          >
            Next
          </button>
        </div>

      </div>
    </div>
  );
}

export default Students;
