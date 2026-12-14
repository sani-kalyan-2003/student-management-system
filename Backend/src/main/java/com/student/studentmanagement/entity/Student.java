package com.student.studentmanagement.entity;




import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "students")

public class Student {
 
		public Student() {
		
		 
	}
		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
		private Long id; 
		@NotBlank(message = "FirstName is requires.")
		@Column(name="first_name",length = 50)
		private String firstName;
		@NotBlank(message = "LastName is Required.")
		@Column(name="last_name",length = 50)
		private String lastName;
		@NotBlank(message="Mail is Rquired.")
		@Email(message = "Enter a Valid Mail.")
		@Column(name = "email",nullable =false,unique = true,length = 100)
		private String email;
		@NotBlank(message = "Phone No is Required.")
		@Column(name = "phone",length = 15)
		private String phone;
		@NotBlank(message = "Course is Reqired.")
		@Column(name="course",length = 50)
		private String course;
		@ManyToOne
		@JoinColumn(name = "department_id")
		private Department department;
		
		// Getters and Setters
		public long getId() {
			return id;
		}
		public void setId(Long id) {
			this.id = id;
		}
		public String getFirstName() {
			return firstName;
		}
		public void setFirstName(String firstName) {
			this.firstName = firstName;
		}
		public String getLastName() {
			return lastName;
		}
		public void setLastName(String lastName) {
			this.lastName = lastName;
		}
		public String getEmail() {
			return email;
		}
		public void setEmail(String email) {
			this.email = email;
		}
		public String getPhone() {
			return phone;
		}
		public void setPhone(String phone) {
			this.phone = phone;
		}
		public String getCourse() {
			return course;
		}
		public void setCourse(String course) {
			this.course = course;
		}
		public Department getDepartment() {
			return department;
		}
		public void setDepartment(Department department) {
			this.department = department;
		}
		
		
		
		
		
		
}
