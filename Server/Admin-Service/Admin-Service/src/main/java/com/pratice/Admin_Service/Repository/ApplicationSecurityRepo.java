package com.pratice.Admin_Service.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pratice.Admin_Service.entity.ApplicationSecurity;

public interface ApplicationSecurityRepo extends JpaRepository<ApplicationSecurity, Long> {

}
