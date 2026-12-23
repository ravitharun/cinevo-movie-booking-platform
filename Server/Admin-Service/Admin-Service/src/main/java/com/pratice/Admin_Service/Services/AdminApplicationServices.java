package com.pratice.Admin_Service.Services;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import com.pratice.Admin_Service.DTO.AdminSettingDto;
import com.pratice.Admin_Service.Repository.AddTheatreRepo;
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
    @Autowired
    private AddTheatreRepo addTheatreRepo;

    // create the admin application setting
    public ResponseEntity<Map<String, Object>> CreateAdminapplicationDefualtSetting(Long userid) {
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
            System.err.println("testing th");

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

    public ResponseEntity<Map<String, Object>> Getapplicationsetting(Long userid) {
        // System.err.println(userid);
        // System.err.println("checking the admin user id");
        Map<String, Object> response = new HashMap<>();
        AdminSettingDto dto = new AdminSettingDto();
        try {
            List<Object[]> admibseettin = addTheatreRepo.findAdminWithAdminsetting(userid);
            System.err.println("Check the admin  setting user id" + "admibseettin.size()" + admibseettin.size());
            System.err.println(admibseettin.size() + "size.length ");
            if (admibseettin.isEmpty()) {
                response.put("settings", "NO Setting is created");
                response.put("status", HttpStatus.NOT_FOUND);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
            }
            Object[] row = admibseettin.get(0);

            dto.setAllow_booking_cancellation((Boolean) row[0]);
            dto.setApplication_booking_setting_id(((Number) row[1]).longValue());

            dto.setApplication_secrityid((Boolean) row[2]);
            dto.setApplicationnotifiactionid(((Number) row[3]).longValue());

            dto.setCancellation_alerts((Boolean) row[4]);
            dto.setCancellation_window_hour(((Number) row[5]).intValue());

            dto.setConvenience_fee(((Number) row[6]).intValue());
            dto.setDefault_currency((String) row[7]);

            dto.setEmail_Notififaction((Boolean) row[8]);
            dto.setIs2fenable((Boolean) row[9]);
            dto.setIsallwoed_refund((Boolean) row[10]);

            dto.setMax_tickets_per_booking(((Number) row[11]).longValue());
            dto.setNew_bokking_alerts((Boolean) row[12]);
            dto.setPayment_alerts((Boolean) row[13]);

            dto.setPayments_refund_setting_id(((Number) row[14]).longValue());
            dto.setSeat_lock_duration_min(((Number) row[15]).longValue());

            dto.setTheater_regstrion_alerts((Boolean) row[16]);
            dto.setUserEmail((String) row[17]);
            dto.setUserid(((Number) row[18]).longValue());
            System.err.println(dto.getApplication_booking_setting_id() + "check the application setting id");
            response.put("settings", dto);
            response.put("status", HttpStatus.OK);
            // adminsettingdto.setAllowBooking_Cancellation()
            return ResponseEntity.status(HttpStatus.OK).body(response);
        } catch (Exception e) {
            System.err.println(e.getMessage());
            response.put("Error", e.getMessage());
            System.err.println("test");
            response.put("status", HttpStatus.INTERNAL_SERVER_ERROR);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    // Update the admin application setting
}