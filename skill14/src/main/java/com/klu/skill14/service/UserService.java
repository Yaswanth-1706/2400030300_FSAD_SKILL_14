package com.klu.skill14.service;

import com.klu.skill14.model.User;
import com.klu.skill14.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository repository;

    // Register
    public User registerUser(User user) {
        return repository.save(user);
    }

    // Login
    public Optional<User> login(String username, String password) {
        Optional<User> user = repository.findByUsername(username);

        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return user;
        }
        return Optional.empty();
    }

    // Get user by ID
    public Optional<User> getUserById(Long id) {
        return repository.findById(id);
    }
}