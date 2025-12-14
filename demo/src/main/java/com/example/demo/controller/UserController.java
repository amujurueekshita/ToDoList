package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Users;
import com.example.demo.repository.UserRepository;


// @Controller
@RestController
@CrossOrigin(origins="http://localhost:5173")//If we not given this then the spring boot block the react to access it
public class UserController {
    @Autowired
    UserRepository ur;

    @PostMapping("/register")
    public String r1(@RequestBody Users u) {
        Users existuser=ur.findByEmail(u.getEmail());
        if(existuser!=null){
            return "user already exist";
        }
        ur.save(u);
        return "Registration done sucessfully";
    }
    @PostMapping("/login")
    public String l1(@RequestBody Users u){
        Users existuser=ur.findByEmail(u.getEmail());
        if(existuser!=null && existuser.getPassword().equals(u.getPassword())){
            return "Login sucessfull";
        }
        return "Invalid email or password";
    }
    
}
//if we use @Controller then return statements checks the html files in template so the @Restcontroller is goes to the react