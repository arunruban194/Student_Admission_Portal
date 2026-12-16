package com.example.demo.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.example.demo.model.AdmissionModel;
import com.example.demo.model.User;
import com.example.demo.services.AdmissionService;

/** Enrolments. "studentid" is the enrolment's own id; "id" is the id of the user who enrolled. */
@CrossOrigin
@RestController
@RequestMapping("/student")
public class AdmissionController {

	@Autowired
	AdmissionService admissionService;

	@GetMapping("/viewStudents")
	public List<AdmissionModel> findAllUsers() {
		return admissionService.findUsers();
	}

	@GetMapping("/{studentid}")
	public AdmissionModel getUserById(@PathVariable int studentid, @AuthenticationPrincipal User user) {
		return findOwn(studentid, user);
	}

	@PostMapping("/addStudent")
	public AdmissionModel addUser(@RequestBody AdmissionModel student, @AuthenticationPrincipal User user) {
		checkRequired(student);
		student.setStudentid(0);
		if (!isAdmin(user)) {
			student.setId(user.getId());
		}
		return admissionService.saveUser(student);
	}

	@GetMapping("/particular/{id}")
	public ResponseEntity<List<AdmissionModel>> getById(@PathVariable long id, @AuthenticationPrincipal User user) {
		checkOwner(id, user);
		return ResponseEntity.ok(admissionService.getUserById(id));
	}

	@DeleteMapping("/{studentid}")
	public void deleteUser(@PathVariable int studentid, @AuthenticationPrincipal User user) {
		findOwn(studentid, user);
		admissionService.deleteById(studentid);
	}

	@PutMapping("/updateStudent/{studentid}")
	public ResponseEntity<AdmissionModel> updateStudent(@PathVariable int studentid,
			@RequestBody AdmissionModel student, @AuthenticationPrincipal User user) {
		checkRequired(student);
		AdmissionModel saved = findOwn(studentid, user);
		saved.setStudentName(student.getStudentName());
		saved.setStudentDoB(student.getStudentDoB());
		saved.setAddress(student.getAddress());
		saved.setMobile(student.getMobile());
		saved.setHsc(student.getHsc());
		saved.setSslc(student.getSslc());
		saved.setEligibility(student.getEligibility());
		saved.setDiploma(student.getDiploma());
		return ResponseEntity.ok(admissionService.saveUser(saved));
	}

	private AdmissionModel findOwn(int studentid, User user) {
		AdmissionModel student = admissionService.getStudentById(studentid);
		checkOwner(student.getId(), user);
		return student;
	}

	private void checkOwner(long ownerId, User user) {
		if (!isAdmin(user) && ownerId != user.getId()) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This enrolment belongs to another student");
		}
	}

	private void checkRequired(AdmissionModel student) {
		if (!StringUtils.hasText(student.getStudentName()) || student.getStudentDoB() == null) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Name and date of birth are required");
		}
	}

	private boolean isAdmin(User user) {
		return user.getAuthorities().stream().anyMatch(role -> "ADMIN".equals(role.getAuthority()));
	}
}
