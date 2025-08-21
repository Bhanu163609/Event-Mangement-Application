package com.bluepal.repository;


import org.springframework.data.mongodb.repository.MongoRepository;
import com.bluepal.model.User;

public interface UserRepository extends MongoRepository<User, String> {
    // Optional: find user by email
    User findByEmail(String email);
}
