package com.pratice.User_Services.Config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class RestClientapi {

    @Bean

    public RestClient restclient() {

        return RestClient.create();

    }
}
