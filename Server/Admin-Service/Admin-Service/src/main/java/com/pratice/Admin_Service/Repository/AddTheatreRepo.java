
package com.pratice.Admin_Service.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.pratice.Admin_Service.entity.AddTheatreEntity;

public interface AddTheatreRepo extends JpaRepository<AddTheatreEntity, Long> {
    // fetch the admin setting from query
    @Query(value = """
                        SELECT
                          booking_security.allow_booking_cancellation,
            booking_security.application_booking_setting_id,

            application_security.is2faenable,

            appnotification.application_notification_id,
            appnotification.cancellation_alerts,

            booking_security.cancellation_window_hour,
            payments_refund_setting.convenience_fee,
            payments_refund_setting.default_currency,

            appnotification.emailnotification,
            application_security.is2faenable,

            payments_refund_setting.is_allow_refund,

            booking_security.max_tickets_per_booking,

            appnotification.new_booking_alerts,
            appnotification.payment_alerts,

            payments_refund_setting.payments_refund_setting_id,

            booking_security.seat_lock_duration_min,

            appnotification.theatre_registration_alerts,

            usr.useremail,
            usr.userid
                        FROM userservices.users AS usr

                        INNER JOIN `admin-services`.application_notification AS appnotification
                            ON usr.userid = appnotification.userid

                        INNER JOIN `admin-services`.application_security AS application_security
                            ON usr.userid = application_security.userid

                        INNER JOIN `admin-services`.booking_setting AS booking_security
                            ON usr.userid = booking_security.userid

                        INNER JOIN `admin-services`.payments_refund_setting AS payments_refund_setting
                            ON usr.userid = payments_refund_setting.userid

                        WHERE usr.userid = :userId
                        """, nativeQuery = true)
    List<Object[]> findAdminWithAdminsetting(@Param("userId") Long userId);
}
