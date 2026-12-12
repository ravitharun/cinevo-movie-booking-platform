package com.pratice.Admin_Service.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class ApplicationSecurity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long ApplicationSecurity_id;
    private long userid;
    private boolean is2FAEnable;

    public long getApplicationSecurity_id() {
        return ApplicationSecurity_id;
    }

    public void setApplicationSecurity_id(long applicationSecurity_id) {
        ApplicationSecurity_id = applicationSecurity_id;
    }

    public long getUserid() {
        return userid;
    }

    public void setUserid(long userid) {
        this.userid = userid;
    }

    public boolean isIs2FAEnable() {
        return is2FAEnable;
    }

    public void setIs2FAEnable(boolean is2faEnable) {
        is2FAEnable = is2faEnable;
    }
}
