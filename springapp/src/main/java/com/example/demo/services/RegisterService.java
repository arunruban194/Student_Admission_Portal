package com.example.demo.services;

import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.server.ResponseStatusException;

import com.example.demo.dao.AuthorityRepository;
import com.example.demo.dao.UserDetailsRepository;
import com.example.demo.model.Authority;
import com.example.demo.model.User;
import com.example.demo.response.SignupRequest;

@Service
public class RegisterService {

	@Autowired
	private AuthorityRepository authorityrepository;

	@Autowired
	private UserDetailsRepository userdetailsrepository;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Transactional
	public User register(SignupRequest request, String roleCode) {
		if (!StringUtils.hasText(request.getUsername()) || !StringUtils.hasText(request.getPassword())) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Username and password are required");
		}
		if (userdetailsrepository.findByUsername(request.getUsername()) != null) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "User already exists");
		}
		User user = new User();
		user.setUsername(request.getUsername());
		user.setPassword(passwordEncoder.encode(request.getPassword()));
		user.setEmail(request.getEmail());
		user.setPhonenumber(request.getPhonenumber());
		user.setAuthorities(Collections.singletonList(findOrCreateRole(roleCode)));
		return userdetailsrepository.save(user);
	}

	private Authority findOrCreateRole(String roleCode) {
		return authorityrepository.findFirstByRoleCode(roleCode).orElseGet(() -> {
			Authority role = new Authority();
			role.setRoleCode(roleCode);
			role.setRoleDescription(roleCode);
			return authorityrepository.save(role);
		});
	}

	public List<User> getUsers() {
		return userdetailsrepository.findAll();
	}

	public User findByUsername(String username) {
		return userdetailsrepository.findByUsername(username);
	}

	@Transactional
	public User updateUser(String username, SignupRequest changes) {
		User user = userdetailsrepository.findByUsername(username);
		if (user == null) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
		}
		user.setEmail(changes.getEmail());
		user.setPhonenumber(changes.getPhonenumber());
		if (StringUtils.hasText(changes.getPassword())) {
			user.setPassword(passwordEncoder.encode(changes.getPassword()));
		}
		return userdetailsrepository.save(user);
	}
}
