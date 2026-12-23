package com.pratice.User_Services.Services;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.pratice.User_Services.Config.Password;
import com.pratice.User_Services.DTO.AdminSingupDto;
import com.pratice.User_Services.DTO.UserSingupDto;
import com.pratice.User_Services.Entity.UserEntity;
import com.pratice.User_Services.Repositry.AdminRepostry;
import com.pratice.User_Services.Repositry.UserRepostry;

import jakarta.transaction.Transactional;

@Service
public class UserServices {

    @Autowired
    public AdminRepostry userRepostry;
    @Autowired
    public UserRepostry UserRepostry;
    @Autowired
    public Password passwordHash;
    @Autowired
    public RestClient restClientApi;

    @Autowired
    JwtService jwt;
    @Value("${admin.service.url}")
    private String adminServiceUrl;

    // new account creation
    @Transactional
    public ResponseEntity<Map<String, Object>> SingUp(AdminSingupDto userSingup) {
        Map<String, Object> m = new HashMap<>();
        try {

            // if Role is Null
            if (userSingup.getRole() == null) {

                m.put("message", "Mssing the Required feilds .");
                m.put("status", HttpStatus.NOT_ACCEPTABLE);
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(m);
            }

            else {
                // input Admin Singup validation
                if (userSingup.getRole() == "Admin") {
                    if (userSingup.getEmail() == null || userSingup.getCity() == null ||
                            userSingup.getFull_anme() == null
                            || Long.toString(userSingup.getMobileNumber()) == null ||
                            userSingup.getRole() == null
                            || userSingup.getPasswoard() == null || userSingup.getState() == null
                            || userSingup.getTheatreAddress() == null || userSingup.getTheatreName() == null) {

                        m.put("message", "Fill the required Feilds");
                        m.put("status", HttpStatus.BAD_REQUEST);
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(m);
                    } else {

                        // input validation for user
                        if (userSingup.getEmail() == null ||
                                userSingup.getFull_anme() == null
                                || Long.toString(userSingup.getMobileNumber()) == null ||
                                userSingup.getRole() == null
                                || userSingup.getPasswoard() == null) {

                            m.put("message", "Fill the required Feilds");
                            m.put("status", HttpStatus.BAD_REQUEST);
                            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(m);
                        }
                    }
                }
            }

            List<UserEntity> u = userRepostry.findByUseremail(userSingup.getEmail());

            if (u.size() >= 1) {
                m.put("message", "These Email is ALredy Created by Some .");
                m.put("status", HttpStatus.NOT_ACCEPTABLE);
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(m);
            }
            UserEntity user = new UserEntity();
            String userPasswrod_hash = passwordHash.Password_hash().encode(userSingup.getPasswoard());
            // user Singup data
            if (userSingup.getRole() == "User") {
                UserSingupDto USER = new UserSingupDto();

                USER.setEmail(userSingup.getEmail());
                USER.setFull_anme(userSingup.getFull_anme());
                USER.setMobileNumber(userSingup.getMobileNumber());
                USER.setRole(userSingup.getRole());
                USER.setPasswoard(userPasswrod_hash);
                user = userRepostry.save(user);
                m.put("message", "User registered successfully");
                m.put("status", HttpStatus.OK);
                m.put("user", USER);

                return ResponseEntity.status(HttpStatus.OK).body(m);
            }
            // Admin ApplicationSetting And Admin AccountCreation
            // Admin AccountCreation
            user.setUseremail(userSingup.getEmail());
            user.setCity(userSingup.getCity());
            user.setUsername(userSingup.getFull_anme());
            user.setUserMobilenumber(userSingup.getMobileNumber());
            user.setuserRole(userSingup.getRole());
            user.setPassowrd(userPasswrod_hash);
            user.setTheatreAddress(userSingup.getTheatreAddress());
            user.setTheatreName(userSingup.getTheatreName());
            user.setState(userSingup.getState());
            // 
            user = userRepostry.save(user);
            System.err.println("user");
            System.err.println("user");
            // Admin ApplicationSetting api to Admin services.
            restClientApi.post()
                    .uri(adminServiceUrl + "/api/Setting/Admin/ApplicationSetting")
                    .body(user.getUserid())
                    .retrieve()
                    .body(String.class);

            // Sucess Response
            m.put("message", "Admin registered successfully");
            m.put("status", HttpStatus.OK);
            m.put("user", user);

            return ResponseEntity.status(HttpStatus.OK).body(m);
        } catch (Exception e) {
            System.err.println(e.getMessage() + "THARUNTHARUN");
            m.put("message", e.getMessage());
            m.put("status", HttpStatus.INTERNAL_SERVER_ERROR);

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(m);
        }
    }

    // validate the user login infromation

    public ResponseEntity<Map<String, Object>> VerfiyUserSignin(String UserRole, String userpassword,
            String useremail) {
        Map<String, Object> m = new HashMap<>();
        System.err.println(UserRole);
        System.err.println(userpassword);
        System.err.println(useremail);
        try {
            List<UserEntity> u = userRepostry.findByUseremail(useremail);
            AdminSingupDto user_login = new AdminSingupDto();
            if (u.size() <= 0) {

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
            }
            boolean isMatch = passwordHash.Password_hash().matches(

                    userpassword,
                    u.get(0).getPassowrd());
            if (u.get(0).getUseremail().equals(useremail) && u.get(0).getuserRole().equals(UserRole) && isMatch) {
                String token = jwt.generateToken(
                        u.get(0).getUseremail(),
                        u.get(0).getuserRole());
                System.err.println(token + "tokentokentokentoken");
                user_login.setCity(u.get(0).getCity());
                user_login.setUserid(u.get(0).getUserid());
                user_login.setRole(u.get(0).getuserRole());
                user_login.setFull_anme(u.get(0).getUsername());
                user_login.setEmail(u.get(0).getUseremail());
                user_login.setMobileNumber(u.get(0).getUserMobilenumber());

                m.put("messsage", "Account Details");
                m.put("data", user_login);
                m.put("token", token);
                m.put("status", HttpStatus.OK);
                return ResponseEntity.status(200).body(m);

            }
            System.err.println("no user");
            m.put("messsage", "Invalid Credtails ");

            m.put("status", 401);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(m);
        } catch (Exception e) {
            System.err.println(e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(m);

        }

    }
}
