package com.student.studentmanagement.controller;

import java.util.List;


import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


import com.student.studentmanagement.entity.Student;
import com.student.studentmanagement.exception.StudentNotFoundException;
import com.student.studentmanagement.service.StudentService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.CrossOrigin;



@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {

	
	private StudentService  studentService;
	
	public StudentController(StudentService studentService) {
		this.studentService=studentService;
	}
	
	//POST
	
	//without ResponseEntity<>  POST API  Status 200 OK
	//@PostMapping("/addstudent") 
	//public Student addStudent(@RequestBody Student student){
	//return studentService.addStudent(student); }
	
	// with ReponseEntity<>   POST Status 201 CREATED
	@PostMapping("/addstudent/{departmentid}")
	public ResponseEntity<Student> addStudent(@Valid @RequestBody Student student,@PathVariable Long departmentid) {
		Student savedStudent=studentService.addStudent(student,departmentid);
		return new ResponseEntity<>(savedStudent,HttpStatus.CREATED);
	}
	
	
	//GET
	@GetMapping("/getallstudents")
	public ResponseEntity<List<Student>> getAllStudent(){
		List<Student> showStudents=studentService.getAllStudents();
		return new ResponseEntity<>(showStudents,HttpStatus.OK);
		
	}
	 
	//GET BY ID
	@GetMapping("/{id}")
	public ResponseEntity<Student> getById(@PathVariable Long id) {
		Student getStudent=studentService.getById(id).orElseThrow(()-> new StudentNotFoundException("Student not found."));
		return new ResponseEntity<>(getStudent,HttpStatus.OK);
	}
	
	//PUT 
	@PutMapping("/{id}")
	public ResponseEntity<Student> updateStudent(@PathVariable Long id,@Valid @RequestBody Student student,@RequestParam(required = false) Long departmentid ) {
		Student update= studentService.updateStudent(id, student,departmentid);
		return new ResponseEntity<>(update,HttpStatus.OK);
	}
	
	//DELET
	@DeleteMapping("/{id}")
	public ResponseEntity<String> delet(@PathVariable Long id) {
		studentService.deletStudent(id);
		return new ResponseEntity<>("Student deleted successfully",HttpStatus.OK);
	}
	
	//SERCH By Department
	@GetMapping("/department/{departmentName}")
	public ResponseEntity<List<Student>> findByDepartment(@PathVariable String departmentName){
		List<Student> dep= studentService.findByDepartment(departmentName);
		return new ResponseEntity<>(dep,HttpStatus.OK);	
	}
	
	//SERCH By Email
	@GetMapping("/email/{email}")
		public ResponseEntity<Student> findByEmail(@PathVariable String email){
		
		Student mail= studentService.findByEmail(email);
		if(mail != null) {
		return new ResponseEntity<>(mail,HttpStatus.OK);
		}
		else {
			 throw new StudentNotFoundException("Mail Doesnot Found or Exist.") ;
		}
	}
	
	//SERCH By firstName
	@GetMapping("/firstname/{firstname}")
	public ResponseEntity<List<Student>> findByfirstName(@PathVariable String firstname){
		List<Student> first_name=studentService.findByfirstname(firstname);
		return new ResponseEntity<>(first_name,HttpStatus.OK);
	}
	
	//SEARCH By Course
	@GetMapping("/course/{course}")
	public ResponseEntity<List<Student>> findByCourse(@PathVariable String course){
		List<Student> courses=studentService.findByCourse(course);
		return new ResponseEntity<>(courses,HttpStatus.OK);
	}
	
	//SEARCH By Partial Name
	@GetMapping("/search/{name}")
	public ResponseEntity<List<Student>> findByFirstNameContaining(@PathVariable String name){
		List<Student> search=studentService.findByFirstNameContaining(name);
		return new ResponseEntity<>(search,HttpStatus.OK);
	}
	
	//SEARCH By case-insensitive search
	@GetMapping("/search-case-insensitive/{name}")
	public ResponseEntity<List<Student>> findByFirstNameContainingIgnoreCase(@PathVariable String name){
		List<Student> caseignor=studentService.findByFirstNameContainingIgnoreCase(name);
		return new ResponseEntity<>(caseignor,HttpStatus.OK);
	}
	
	//SEARCH By Ascending order
	@GetMapping("/ascending")
	public ResponseEntity<List<Student>> findAllByOrderByFirstNameAsc(){
		List<Student> ascending=studentService.findAllByOrderByFirstNameAsc();
		return new ResponseEntity<>(ascending,HttpStatus.OK);
	}
	
	//Pagination
	@GetMapping("/pagination")
	public ResponseEntity<Page<Student>> getStudentsWithPagination(@RequestParam(defaultValue = "0") int page,@RequestParam(defaultValue = "5") int size){
		Page<Student> pages=studentService.getStudentWithPagination(page, size);
		
		return new ResponseEntity<>(pages,HttpStatus.OK);
	}
	
	//Sorting+Pagination
	@GetMapping("/sort-pagination")
	public ResponseEntity<Page<Student>> getStudentwithPaginationBySorting(@RequestParam(defaultValue = "0")int page,@RequestParam(defaultValue = "5")int size){
		Page<Student> pages=studentService.getStudentswithPaginationBySorting(page, size);
		return new ResponseEntity<>(pages,HttpStatus.OK);
	}
	
}

