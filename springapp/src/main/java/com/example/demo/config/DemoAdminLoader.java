package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.demo.response.SignupRequest;
import com.example.demo.services.RegisterService;

/** Creates the demo admin on the first start, so a fresh clone has an admin login. */
@Component
public class DemoAdminLoader implements CommandLineRunner {

	@Autowired
	private RegisterService registerService;

	@Value("${app.admin.username}")
	private String username;

	@Value("${app.admin.password}")
	private String password;

	@Override
	public void run(String... args) {
		if (registerService.findByUsername(username) != null) {
			return;
		}
		SignupRequest admin = new SignupRequest();
		admin.setUsername(username);
		admin.setPassword(password);
		admin.setEmail("Admin");
		admin.setPhonenumber("0000000000");
		registerService.register(admin, "ADMIN");
	}
}
