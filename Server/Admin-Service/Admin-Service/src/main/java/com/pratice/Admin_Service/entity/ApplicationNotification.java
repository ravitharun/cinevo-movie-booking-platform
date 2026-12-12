package com.pratice.Admin_Service.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.servlet.Registration;

@Entity
public class ApplicationNotification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long ApplicationNotification_id;
    private long userid;
    private boolean emailnotification;
    private boolean NewBookingAlerts;
    private boolean CancellationAlerts;
    private boolean PaymentAlerts;
    private boolean TheatreRegistrationAlerts;

    public Long getApplicationNotification_id() {
        return ApplicationNotification_id;
    }

    public void setApplicationNotification_id(Long applicationNotification_id) {
        ApplicationNotification_id = applicationNotification_id;
    }

    public long getUserid() {
        return userid;
    }

    public void setUserid(long userid) {
        this.userid = userid;
    }

    public boolean isEmailnotification() {
        return emailnotification;
    }

    public void setEmailnotification(boolean emailnotification) {
        this.emailnotification = emailnotification;
    }

    public boolean isNewBookingAlerts() {
        return NewBookingAlerts;
    }

    public void setNewBookingAlerts(boolean newBookingAlerts) {
        NewBookingAlerts = newBookingAlerts;
    }

    public boolean isCancellationAlerts() {
        return CancellationAlerts;
    }

    public void setCancellationAlerts(boolean cancellationAlerts) {
        CancellationAlerts = cancellationAlerts;
    }

    public boolean isPaymentAlerts() {
        return PaymentAlerts;
    }

    public void setPaymentAlerts(boolean paymentAlerts) {
        PaymentAlerts = paymentAlerts;
    }

    public boolean isTheatreRegistrationAlerts() {
        return TheatreRegistrationAlerts;
    }

    public void setTheatreRegistrationAlerts(boolean theatreRegistrationAlerts) {
        TheatreRegistrationAlerts = theatreRegistrationAlerts;
    }

}
