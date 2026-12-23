package com.pratice.Admin_Service.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.pratice.Admin_Service.Services.AdminApplicationServices;

@RestController
@RequestMapping("/api")
// @CrossOrigin(origins = { "http://localhost:5173", "http://192.168.0.6:5173",
// "https://cinevo-teal.vercel.app" })
public class ApplicationSetting {

    @Autowired
    private AdminApplicationServices adminApplicationServices;

    // adding the admin applicationSetting.
    // application setting Creation Admin
    @PostMapping("/Admin/ApplicationSetting")

    public ResponseEntity<Map<String, Object>> CreateAdminapplicationSetting(@RequestBody long userid) {
        return adminApplicationServices.CreateAdminapplicationDefualtSetting(userid);
    }

    @GetMapping("/admin/settings")
    public ResponseEntity<Map<String, Object>> GetAdminApplicationSetting(@RequestParam("userid") long userid) {
        return adminApplicationServices.Getapplicationsetting(userid);
    }

}
