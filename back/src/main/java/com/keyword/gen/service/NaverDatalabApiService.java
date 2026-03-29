package com.keyword.gen.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.keyword.gen.dto.DatalabTrendRequestDto;
import com.keyword.gen.dto.DatalabTrendResponseDto;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class NaverDatalabApiService {

    private final String CLIENT_ID = "6V1fI8CLBcC6WBj4WDzq";
    private final String CLIENT_SECRET = "G0g1duiCvR";
    private final String API_URL = "https://openapi.naver.com/v1/datalab/search";

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public NaverDatalabApiService() {
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    public DatalabTrendResponseDto fetchTrendData(DatalabTrendRequestDto requestDto) {
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-Naver-Client-Id", CLIENT_ID);
        headers.set("X-Naver-Client-Secret", CLIENT_SECRET);
        headers.set("Content-Type", "application/json");

        HttpEntity<DatalabTrendRequestDto> entity = new HttpEntity<>(requestDto, headers);

        try {
            ResponseEntity<String> response = restTemplate.exchange(API_URL, HttpMethod.POST, entity, String.class);

            if (response.getStatusCode().is2xxSuccessful()) {
                return objectMapper.readValue(response.getBody(), DatalabTrendResponseDto.class);
            } else {
                System.err.println("Naver Datalab API Error: " + response.getStatusCode() + " - " + response.getBody());
                return null;
            }
        } catch (Exception e) {
            System.err.println("Exception calling Naver Datalab API: " + e.getMessage());
            e.printStackTrace();
            return null;
        }
    }
}
