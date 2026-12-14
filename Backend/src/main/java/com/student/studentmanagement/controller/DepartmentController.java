package com.student.studentmanagement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.student.studentmanagement.entity.Department;
import com.student.studentmanagement.service.DepartmentService;
import org.springframework.web.bind.annotation.DeleteMapping;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "http://localhost:3000")
public class DepartmentController {

		private DepartmentService departmentService;
		
		public DepartmentController(DepartmentService departmentService) {
			this.departmentService=departmentService;
		}
		
		//POST API 
		@PostMapping("/adddepartment")
		public ResponseEntity<Department> addDepartment(@RequestBody Department depatmnet){
			Department save=departmentService.addDepartments(depatmnet);
			return new ResponseEntity<>(save,HttpStatus.CREATED);
		}
		
		//GET API
		@GetMapping("/getalldepartments")
		public ResponseEntity<List<Department>> getAllDepartments(){
			List<Department> get=departmentService.getDepartments();
			return new ResponseEntity<>(get,HttpStatus.OK);
		}
		
		@GetMapping("/{id}")
		public ResponseEntity<Department> getDepartmentById(@PathVariable Long id) {
		    Department department = departmentService.getDepartmentById(id)
		        .orElseThrow(() -> new RuntimeException("Department not found"));

		    return new ResponseEntity<>(department, HttpStatus.OK);
		}

		// UPDATE Department
		@PutMapping("/{id}")
		public ResponseEntity<Department> updateDepartment(
		        @PathVariable Long id,
		        @RequestBody Department department) {

		    Department updated = departmentService.updateDepartment(id, department);
		    return new ResponseEntity<>(updated, HttpStatus.OK);
		}
		
		// DELETE Department
		@DeleteMapping("/{id}")
		public ResponseEntity<Void> deleteDepartment(@PathVariable Long id) {
		    departmentService.deleteDepartment(id);
		    return ResponseEntity.noContent().build();
		}
}
