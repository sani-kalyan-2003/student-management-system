package com.student.studentmanagement.entity;

import java.util.List;


import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name="departments")
public class Department {

		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
		private Long id;
		@Column(unique = true,nullable = false)
		private String departmentName;
		private String description;
		
		@OneToMany(mappedBy = "department")
		@JsonIgnore
		private List<Student> students;
		
		//Getters and Setters
		public Long getId() {
			return id;
		}
		public void setId(Long id) {
			this.id=id;
		}
		public String getDepartmentName() {
			return departmentName;
		}
		public void setDepartmentName(String department) {
			this.departmentName=department;
		}
		public String getDescription() {
			return description;
		}
		public void setDescription(String description) {
			this.description=description;
		}
		public List<Student> getStudents(){
			return students;
		}
		public void setStudents(List<Student> students) {
			this.students=students;
		}
	
		//Constructor
		public Department() {
			
		}
}
