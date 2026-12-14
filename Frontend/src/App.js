import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import Departments from './components/Departments';
import AddStudent from './components/AddStudent'; 
import EditStudent from './components/EditStudent';
import AddDepartment from './components/AddDepartment';
import EditDepartment from './components/EditDepartment';
import StudentDetails from './components/StudentDetails';

import './App.css';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
         <Header/>
         <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
         <Route path="/departments" element={<Departments />} />
         <Route path="/add-student" element={<AddStudent />} />
        <Route path="/edit-student/:id" element={<EditStudent />} />
        <Route path="/add-department" element={<AddDepartment />} />
        <Route path="/edit-department/:id" element={<EditDepartment />} />
        <Route path="/student-details/:id" element={<StudentDetails />} />
        </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;