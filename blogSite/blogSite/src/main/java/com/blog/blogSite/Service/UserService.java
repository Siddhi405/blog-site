package com.blog.blogSite.Service;

import com.blog.blogSite.Model.User;
import com.blog.blogSite.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;
    public User registerUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepo.save(user);
    }

    public Optional<User> getUserByUsername(String username){
        return userRepo.findByUsername(username);
    }

    public User loginUser(String email, String password) {
        Optional<User> optionalUser= userRepo.findByEmail(email);
        if(optionalUser.isPresent()){
            User user = optionalUser.get();
            if(passwordEncoder.matches(password, user.getPassword())){
                return user;
            }else {
                throw new RuntimeException("Invalid Password");
            }
        }else {
            throw new RuntimeException("User not found");
        }
    }
}
