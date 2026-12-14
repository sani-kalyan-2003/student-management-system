package com.student.studentmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.student.studentmanagement.entity.Department;

public interface DepartmentRepoInter extends JpaRepository<Department, Long>{

}
