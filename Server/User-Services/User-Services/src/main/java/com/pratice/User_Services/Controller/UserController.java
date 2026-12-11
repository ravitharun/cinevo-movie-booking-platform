package com.pratice.User_Services.Controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;

// import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.pratice.User_Services.DTO.AdminSingupDto;
import com.pratice.User_Services.Services.UserServices;

/**
 * UserController
 */
@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = { "http://localhost:5173", "http://192.168.0.6:5173", "https://cinevo-teal.vercel.app" })
// @CrossOrigin("http://localhost:5173")
public class UserController {

    @Autowired
    public UserServices userServices;

    @GetMapping("/")

    public String TESTSERVER() {
        System.err.println("USER SERVICES API CALL LOGS");

        return "Server is Running (userServices)";
    }

    @PostMapping("/singup")

    public ResponseEntity<Map<String, Object>> UserSingup(@RequestBody AdminSingupDto userSingup) {

        return userServices.SingUp(userSingup);

    }

    @GetMapping("/Singin")

    public ResponseEntity<Map<String, Object>> SingIn(@RequestParam("Role") String UserRole,
            @RequestParam("userpassword") String userpassword,
            @RequestParam("useremail") String useremail) {

        return userServices.VerfiyUserSignin(UserRole, userpassword, useremail);
    }

}