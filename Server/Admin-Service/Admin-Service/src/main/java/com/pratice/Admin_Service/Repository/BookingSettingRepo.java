package com.pratice.Admin_Service.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pratice.Admin_Service.entity.BookingSetting;

public interface BookingSettingRepo extends JpaRepository<BookingSetting, Long> {

}
