package com.pratice.Admin_Service.entity;

import jakarta.annotation.Generated;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class PaymentsRefundSetting {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private long PaymentsRefundSetting_id;
    private long userid;
    private String Default_Currency;
    private long Convenience_Fee;
    private boolean isAllowRefund;
    public long getPaymentsRefundSetting_id() {
        return PaymentsRefundSetting_id;
    }
    public void setPaymentsRefundSetting_id(long paymentsRefundSetting_id) {
        PaymentsRefundSetting_id = paymentsRefundSetting_id;
    }
    public long getUserid() {
        return userid;
    }
    public void setUserid(long userid) {
        this.userid = userid;
    }
    public String getDefault_Currency() {
        return Default_Currency;
    }
    public void setDefault_Currency(String default_Currency) {
        Default_Currency = default_Currency;
    }
    public long getConvenience_Fee() {
        return Convenience_Fee;
    }
    public void setConvenience_Fee(long convenience_Fee) {
        Convenience_Fee = convenience_Fee;
    }
    public boolean isAllowRefund() {
        return isAllowRefund;
    }
    public void setAllowRefund(boolean isAllowRefund) {
        this.isAllowRefund = isAllowRefund;
    }

}
