package com.pratice.Admin_Service.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.servlet.Registration;

@Entity
public class BookingSetting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long Application_BookingSetting_id;
    private long userid;

    private long Max_TicketsPerBooking;
    private int Cancellation_Window_Hour;
    private int Seat_LockDuration_Min;
    private boolean AllowBooking_Cancellation;
    public Long getApplication_BookingSetting_id() {
        return Application_BookingSetting_id;
    }
    public void setApplication_BookingSetting_id(Long application_BookingSetting_id) {
        Application_BookingSetting_id = application_BookingSetting_id;
    }
    public long getUserid() {
        return userid;
    }
    public void setUserid(long userid) {
        this.userid = userid;
    }
    public long getMax_TicketsPerBooking() {
        return Max_TicketsPerBooking;
    }
    public void setMax_TicketsPerBooking(long max_TicketsPerBooking) {
        Max_TicketsPerBooking = max_TicketsPerBooking;
    }
    public int getCancellation_Window_Hour() {
        return Cancellation_Window_Hour;
    }
    public void setCancellation_Window_Hour(int cancellation_Window_Hour) {
        Cancellation_Window_Hour = cancellation_Window_Hour;
    }
    public int getSeat_LockDuration_Min() {
        return Seat_LockDuration_Min;
    }
    public void setSeat_LockDuration_Min(int seat_LockDuration_Min) {
        Seat_LockDuration_Min = seat_LockDuration_Min;
    }
    public boolean isAllowBooking_Cancellation() {
        return AllowBooking_Cancellation;
    }
    public void setAllowBooking_Cancellation(boolean allowBooking_Cancellation) {
        AllowBooking_Cancellation = allowBooking_Cancellation;
    }

}
