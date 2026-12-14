Student Management System
A full-stack Student Management System built using Java, Spring Boot, React.js, and MySQL. This application helps manage student and department information through a responsive web interface and RESTful APIs.
Features 
Student Management
- Add new students
- View all students
- View individual student details
- Update student information
- Delete student records
- Assign students to departments
Department Management
- Add departments
- View all departments
- Update department information
- Delete departments
Dashboard
- Total students count
- Total departments count
- Course statistics
- Recently added students
Additional Features
- Search students
- Sort student records
- Pagination
- Responsive user interface
- REST API integration using Axios

Technologies Used
Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven
- MySQL
Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

Project Structure
student-management-system/
│
├── Backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── Frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md

Database Configuration
1. Install and start MySQL.
2. Create a database for the application.
3. Configure the database URL, username, and password in the backend application.properties file.
4. Keep your database credentials private. Do not commit real passwords to GitHub.

   Run the Backend
Open the Backend folder in Eclipse or your preferred Java IDE.

Configure the MySQL database connection and run the Spring Boot application.

Backend URL:
http://localhost:8080

Run the Frontend
Open a terminal inside the Frontend folder and execute:
npm install
npm start
Frontend URL:
http://localhost:3000


REST API Endpoints
Student APIs
Method	       Endpoint               	                 Description
POST	    /api/students/addstudent/{departmentId}	        Add student
GET	      /api/students/getallstudents	                  Get all students
GET	      /api/students/{id}	                            Get student by ID
PUT	      /api/students/{id}	                            Update student
DELETE	  /api/students/{id}	                            Delete studentDepartment APIs

Method	      Endpoint	                                 Description
POST	      /api/departments/adddepartment	           Add department
GET	        /api/departments/getalldepartments	       Get all departments
GET	        /api/departments/{id}	                     Get department by ID
PUT	        /api/departments/{id}	                     Update department
DELETE	    /api/departments/{id}	                     Delete department


Author
Pavan Kalyan Sani
GitHub: https://github.com/sani-kalyan-2003

This project was developed as part of my Java Full Stack Development learning journey.
