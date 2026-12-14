package com.student.studentmanagement.service;


import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.student.studentmanagement.entity.Department;
import com.student.studentmanagement.entity.Student;
import com.student.studentmanagement.repository.DepartmentRepoInter;
import com.student.studentmanagement.repository.StudentRepoInter;

@Service
public class StudentService {

		
		private StudentRepoInter studentRepo;
		private DepartmentRepoInter departmentRepo;
		
		public StudentService(StudentRepoInter studentRepo,DepartmentRepoInter departmentRepo) {
			this.studentRepo=studentRepo;
			this.departmentRepo=departmentRepo;
		}
	
		//Add Student 
		public Student addStudent(Student student,Long departmentid) {
			Department department=departmentRepo.findById(departmentid)
					.orElseThrow(() ->new RuntimeException("Department Doesn't Exist."));
			student.setDepartment(department);
			return studentRepo.save(student);
			}
		
		//Get all Students
		public List<Student> getAllStudents() {
			return studentRepo.findAll();
		}
		
		//Get by Id
		public Optional<Student> getById(Long id){ 
			return studentRepo.findById(id);
		}
		
		//Update 
		public Student updateStudent(Long id,Student updateStudent,Long departmentid) {
							
			Student st=studentRepo.findById(id)
					.orElseThrow(() -> new IllegalArgumentException("Student not found."));
			
			st.setFirstName(updateStudent.getFirstName());
			st.setLastName(updateStudent.getLastName());
			st.setEmail(updateStudent.getEmail()); 
			st.setPhone(updateStudent.getPhone());
			st.setCourse(updateStudent.getCourse());
			
			if(departmentid != null) {
				Department department=departmentRepo.findById(departmentid)
						.orElseThrow(() -> new RuntimeException("Department Not Found"));
				st.setDepartment(department);
			}
			
			return studentRepo.save(st);
		}
		
		//Delete
		public void deletStudent(Long id) {
			studentRepo.deleteById(id);
		}
		
		//Serch by Departmnet
		public List<Student> findByDepartment(String departmentName){
			
			return studentRepo.findByDepartment_DepartmentName(departmentName);
		}
		
		//Search by Email
		public Student findByEmail(String email) {
			
			return studentRepo.findByEmail(email);
		}
		
		//Search by firstName
		public List<Student> findByfirstname(String firstName) {
			return studentRepo.findByFirstName(firstName);
		}
		
		//Search by course
		public List<Student> findByCourse(String course) {
			return studentRepo.findByCourse(course);
		}
		
		//Partial Search by using Containing
		public List<Student> findByFirstNameContaining(String name){
			return studentRepo.findByFirstNameContaining(name);
		}
		
		//Case-insensitive search
		public List<Student> findByFirstNameContainingIgnoreCase(String name){
			return studentRepo.findByFirstNameContainingIgnoreCase(name);
		}
		
		//Search by Ascending order
		public List<Student> findAllByOrderByFirstNameAsc(){
			return studentRepo.findAllByOrderByFirstNameAsc();
		}
		
		//Pagination
		public Page<Student> getStudentWithPagination(int page ,int size){
			
			Pageable pageable=PageRequest.of(page,size);
			return studentRepo.findAll(pageable);
			
		}
		
		//sorting+Pagination
		
		public Page<Student> getStudentswithPaginationBySorting(int page,int size){
			
			Pageable pages=PageRequest.of(page,size,Sort.by("firstName").ascending());
			return studentRepo.findAll(pages);
		}
}
