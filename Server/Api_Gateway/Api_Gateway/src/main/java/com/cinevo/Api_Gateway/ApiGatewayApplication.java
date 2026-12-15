
package com.cinevo.Api_Gateway;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;

@SpringBootApplication
@CrossOrigin(origins = {
		"https://cinevo-teal.vercel.app",
		"https://cinevo-git-testing-tharuns-projects-580f6be0.vercel.app"
})
public class ApiGatewayApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApiGatewayApplication.class, args);
	}

	@Value("${app.services.user-url}")
	private String userServiceUrl;

	@Value("${app.services.admin-url}")
	private String adminServiceUrl;

	@Bean
	public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {

		return builder.routes()

				.route("user-service", r -> r
						.path("/api/user/**")
						.uri(userServiceUrl))

				.route("admin-service", r -> r
						.path("/api/admin/**")
						.uri(adminServiceUrl))

				.build();
	}
}
