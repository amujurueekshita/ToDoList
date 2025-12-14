package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Users;
import com.example.demo.repository.UserRepository;
import org.springframework.web.bind.annotation.GetMapping;



@RestController
@RequestMapping("/api/crud")
@CrossOrigin(origins = "http://localhost:5173")
public class CrudController {
    @Autowired
    UserRepository ur;
    @PutMapping("/update/{x}")
    public String u(@PathVariable String x,@RequestBody Users u){
        Users existuser=ur.findByEmail(u.getEmail());
        if(existuser!=null && existuser.getPassword().equals(u.getPassword())){
            existuser.setPassword(x);
            ur.save(existuser);
            return "updated sucessfully";
        }
        return "Invalid email or password";
    }
    @DeleteMapping("/delete")
    public String u(@RequestBody Users u){
        Users existuser=ur.findByEmail(u.getEmail());
        if(existuser!=null && existuser.getPassword().equals(u.getPassword())){
            ur.delete(existuser);
            return "Deleted Sucessfully";
        }
        return "Invalid email or password";
    }
    @GetMapping("/vall")
    List<Users> v1(){
        List<Users> data=ur.findAll();
        return data;
    }
    
}
