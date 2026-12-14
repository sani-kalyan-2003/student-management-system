package com.student.studentmanagement.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.student.studentmanagement.entity.Department;
import com.student.studentmanagement.repository.DepartmentRepoInter;

@Service
public class DepartmentService  {

		private DepartmentRepoInter departmentRepo;
		
		public DepartmentService(DepartmentRepoInter departmentrepo) {
			this.departmentRepo=departmentrepo;
		}
		
		//add department
		public Department addDepartments(Department departmnet) {
			return departmentRepo.save(departmnet);
		}
		
		//get all departments
		public List<Department> getDepartments(){
			return departmentRepo.findAll();
		}
		
		//get by id
		public Optional<Department> getDepartmentById(Long id){ 
			return departmentRepo.findById(id);
		}
		
		// Update department
		public Department updateDepartment(Long id, Department updatedDepartment) {

		    Department existingDepartment = departmentRepo.findById(id)
		        .orElseThrow(() -> new RuntimeException("Department not found"));

		    existingDepartment.setDepartmentName(updatedDepartment.getDepartmentName());
		    existingDepartment.setDescription(updatedDepartment.getDescription());

		    return departmentRepo.save(existingDepartment);
		}
		
		// Delete Department
		public void deleteDepartment(Long id) {
		    if (!departmentRepo.existsById(id)) {
		        throw new RuntimeException("Department not found");
		    }

		    departmentRepo.deleteById(id);
		}
		
		
}
