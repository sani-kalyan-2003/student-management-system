package com.student.studentmanagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student.studentmanagement.entity.Department;
import com.student.studentmanagement.entity.Student;

public interface StudentRepoInter extends JpaRepository<Student, Long>{
	
	List<Student> findByDepartment_DepartmentName(String departmentName);
	
	Student findByEmail(String email);
	
	List<Student> findByFirstName(String firstName);
	
	List<Student> findByCourse(String course);

	List<Student> findByFirstNameContaining(String name);
	
	List<Student> findByFirstNameContainingIgnoreCase(String name);
	
	List<Student> findAllByOrderByFirstNameAsc();

	

	

	
}
