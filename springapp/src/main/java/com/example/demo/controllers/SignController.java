package com.example.demo.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.User;
import com.example.demo.response.SignupRequest;
import com.example.demo.services.RegisterService;

@CrossOrigin
@RestController
@RequestMapping("/users")
public class SignController {

	@Autowired
	private RegisterService registerservice;

	@PostMapping("/addUser")
	public User addUser(@RequestBody SignupRequest request) {
		return registerservice.register(request, "USER");
	}

	@GetMapping("/viewusers")
	@PreAuthorize("hasAuthority('ADMIN')")
	public List<User> findAllUsers() {
		return registerservice.getUsers();
	}

	@PutMapping("/update/{username}")
	@PreAuthorize("hasAuthority('ADMIN') or authentication.name == #p1")
	public User updateUser(@RequestBody SignupRequest changes, @PathVariable String username) {
		return registerservice.updateUser(username, changes);
	}
}
