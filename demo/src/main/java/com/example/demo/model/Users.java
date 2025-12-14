package com.example.demo.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Users {
    @Id
    @GeneratedValue(strategy=(GenerationType.IDENTITY))
    int id;

    @Column
    public String username;
    public String email;
    public String password;

    public void setUsername(String u){
        this.username=u;
    }

    public void setEmail(String e){
        this.email=e;
    }

    public void setPassword(String p){
        this.password=p;
    }

    public String getUsername(){
        return this.username;
    }

    public String getEmail(){
        return this.email;
    }

    public String getPassword(){
        return this.password;
    }

}
