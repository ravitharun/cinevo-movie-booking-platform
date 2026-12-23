package com.pratice.Admin_Service.DTO;

public class AdminSettingDto {
    private long applicationnotifiactionid;
    private boolean cancellation_alerts;
    private boolean new_bokking_alerts;
    private boolean payment_alerts;
    private boolean theater_regstrion_alerts;
    private boolean email_Notififaction;
    private long userid;
    private boolean application_secrityid;
    private boolean is2fenable;
    private long payments_refund_setting_id;
    private long convenience_fee;
    private long application_booking_setting_id;
    private boolean allow_booking_cancellation;
    private long cancellation_window_hour;
    private long max_tickets_per_booking;
    private long seat_lock_duration_min;
    private String userEmail;
    private boolean isallwoed_refund;
    private String default_currency;

    public long getApplicationnotifiactionid() {
        return applicationnotifiactionid;
    }

    public void setApplicationnotifiactionid(long applicationnotifiactionid) {
        this.applicationnotifiactionid = applicationnotifiactionid;
    }

    public boolean isCancellation_alerts() {
        return cancellation_alerts;
    }

    public void setCancellation_alerts(boolean cancellation_alerts) {
        this.cancellation_alerts = cancellation_alerts;
    }

    public boolean isNew_bokking_alerts() {
        return new_bokking_alerts;
    }

    public void setNew_bokking_alerts(boolean new_bokking_alerts) {
        this.new_bokking_alerts = new_bokking_alerts;
    }

    public boolean isPayment_alerts() {
        return payment_alerts;
    }

    public void setPayment_alerts(boolean payment_alerts) {
        this.payment_alerts = payment_alerts;
    }

    public boolean isTheater_regstrion_alerts() {
        return theater_regstrion_alerts;
    }

    public void setTheater_regstrion_alerts(boolean theater_regstrion_alerts) {
        this.theater_regstrion_alerts = theater_regstrion_alerts;
    }

    public boolean isEmail_Notififaction() {
        return email_Notififaction;
    }

    public void setEmail_Notififaction(boolean email_Notififaction) {
        this.email_Notififaction = email_Notififaction;
    }

    public long getUserid() {
        return userid;
    }

    public void setUserid(long userid) {
        this.userid = userid;
    }

    public boolean isApplication_secrityid() {
        return application_secrityid;
    }

    public void setApplication_secrityid(boolean application_secrityid) {
        this.application_secrityid = application_secrityid;
    }

    public boolean isIs2fenable() {
        return is2fenable;
    }

    public void setIs2fenable(boolean is2fenable) {
        this.is2fenable = is2fenable;
    }

    public long getPayments_refund_setting_id() {
        return payments_refund_setting_id;
    }

    public void setPayments_refund_setting_id(long payments_refund_setting_id) {
        this.payments_refund_setting_id = payments_refund_setting_id;
    }

    public long getConvenience_fee() {
        return convenience_fee;
    }

    public void setConvenience_fee(long convenience_fee) {
        this.convenience_fee = convenience_fee;
    }

    public long getApplication_booking_setting_id() {
        return application_booking_setting_id;
    }

    public void setApplication_booking_setting_id(long application_booking_setting_id) {
        this.application_booking_setting_id = application_booking_setting_id;
    }

    public boolean isAllow_booking_cancellation() {
        return allow_booking_cancellation;
    }

    public void setAllow_booking_cancellation(boolean allow_booking_cancellation) {
        this.allow_booking_cancellation = allow_booking_cancellation;
    }

    public long getCancellation_window_hour() {
        return cancellation_window_hour;
    }

    public void setCancellation_window_hour(long cancellation_window_hour) {
        this.cancellation_window_hour = cancellation_window_hour;
    }

    public long getMax_tickets_per_booking() {
        return max_tickets_per_booking;
    }

    public void setMax_tickets_per_booking(long max_tickets_per_booking) {
        this.max_tickets_per_booking = max_tickets_per_booking;
    }

    public long getSeat_lock_duration_min() {
        return seat_lock_duration_min;
    }

    public void setSeat_lock_duration_min(long seat_lock_duration_min) {
        this.seat_lock_duration_min = seat_lock_duration_min;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public boolean isIsallwoed_refund() {
        return isallwoed_refund;
    }

    public void setIsallwoed_refund(boolean isallwoed_refund) {
        this.isallwoed_refund = isallwoed_refund;
    }

    public String getDefault_currency() {
        return default_currency;
    }

    public void setDefault_currency(String default_currency) {
        this.default_currency = default_currency;
    }
}
