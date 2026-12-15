package com.pratice.Admin_Service.Services;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import com.pratice.Admin_Service.Repository.ApplicationNotificationRepo;
import com.pratice.Admin_Service.Repository.ApplicationSecurityRepo;
import com.pratice.Admin_Service.Repository.BookingSettingRepo;
import com.pratice.Admin_Service.Repository.PaymentsRefundSettingRepo;
import com.pratice.Admin_Service.entity.ApplicationNotification;
import com.pratice.Admin_Service.entity.ApplicationSecurity;
import com.pratice.Admin_Service.entity.BookingSetting;
import com.pratice.Admin_Service.entity.PaymentsRefundSetting;

import jakarta.transaction.Transactional;

/**
 * AdminApplicationServices
 */

@Service
@Transactional
public class AdminApplicationServices {

    @Autowired
    private ApplicationNotificationRepo applicationNotificationRepo;
    // @Autowired
    @Autowired
    private BookingSettingRepo BookingSettingRepo;
    @Autowired
    private PaymentsRefundSettingRepo PaymentsRefundSettingRepo;
    @Autowired
    private ApplicationSecurityRepo ApplicationSecurityRepo;

    // create the admin application setting
    public ResponseEntity<Map<String, Object>> CreateAdminapplicationDefualtSetting(long userid) {
        Map<String, Object> response = new HashMap<>();
        try {

            if (userid <= 0) {
                response.put("status", false);
                response.put("message", "User ID is missing or invalid.");

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            }
            ApplicationNotification applicationNotification = new ApplicationNotification();
            applicationNotification.setUserid(userid);
            applicationNotification.setPaymentAlerts(true);
            applicationNotification.setEmailnotification(true);
            applicationNotification.setNewBookingAlerts(true);
            applicationNotification.setTheatreRegistrationAlerts(true);
            applicationNotification.setCancellationAlerts(true);

            // ApplicationSecurity
            ApplicationSecurity applicationSecurity = new ApplicationSecurity();
            applicationSecurity.setUserid(userid);
            applicationSecurity.setIs2FAEnable(false);

            // BookingSetting
            BookingSetting bookingSetting = new BookingSetting();
            bookingSetting.setUserid(userid);
            bookingSetting.setAllowBooking_Cancellation(false);
            bookingSetting.setCancellation_Window_Hour(2);
            bookingSetting.setSeat_LockDuration_Min(20);
            bookingSetting.setMax_TicketsPerBooking(10000);

            // PaymentsRefundSetting
            PaymentsRefundSetting paymentsRefundSetting = new PaymentsRefundSetting();
            paymentsRefundSetting.setUserid(userid);
            paymentsRefundSetting.setAllowRefund(false);
            paymentsRefundSetting.setConvenience_Fee(9000);
            paymentsRefundSetting.setDefault_Currency("INR");
            // Repo to save in the db
            applicationNotificationRepo.save(applicationNotification);
            BookingSettingRepo.save(bookingSetting);
            ApplicationSecurityRepo.save(applicationSecurity);
            PaymentsRefundSettingRepo.save(paymentsRefundSetting);

            response.put("status", HttpStatus.CREATED);
            response.put("messsgae", "Default Application Setting Created");
            response.put("status", true);
            System.err.println("Applicationd efult saved");
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            System.err.println(e.getMessage());
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
            // return "server error";
        }
    }

    // Fetch the admin application setting

    // Update the admin application setting
}