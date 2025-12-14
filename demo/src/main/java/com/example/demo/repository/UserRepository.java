package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.Users;



public interface UserRepository extends JpaRepository<Users,Integer> {
    Users findByEmail(String e);
    Users findByPassword(String p);
}
