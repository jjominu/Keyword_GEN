package com.keyword.gen.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.keyword.gen.dto.KeywordResponseDto;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;

@Service
public class NaverSearchApiService {

    private final String API_KEY = "01000000006f9cbc5987da003287dcbfdcf7aba9d46ea27710750c9acff264e6f1be35d82f";
    private final String SECRET_KEY = "AQAAAABvnLxZh9oAMofcv9z3q6nUgTYurLHb7D6+sdVrtlxcxA==";
    private final String CUSTOMER_ID = "3482891";
    private final String BASE_URL = "https://api.searchad.naver.com";

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public NaverSearchApiService() {
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    private String generateSignature(String timestamp, String method, String path) throws GeneralSecurityException {
        String message = timestamp + "." + method + "." + path;
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(SECRET_KEY.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        return Base64.getEncoder().encodeToString(mac.doFinal(message.getBytes(StandardCharsets.UTF_8)));
    }

    private HttpHeaders getHeaders(String method, String path) {
        HttpHeaders headers = new HttpHeaders();
        try {
            String timestamp = String.valueOf(System.currentTimeMillis());
            headers.set("X-Timestamp", timestamp);
            headers.set("X-API-KEY", API_KEY);
            headers.set("X-Customer", CUSTOMER_ID);
            headers.set("X-Signature", generateSignature(timestamp, method, path));
        } catch (GeneralSecurityException e) {
            throw new RuntimeException("Failed to generate signature for Naver API", e);
        }
        return headers;
    }

    public List<KeywordResponseDto> fetchKeywordData(List<String> keywords) {
        List<KeywordResponseDto> allData = new ArrayList<>();
        String collectedAt = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

        for (String keyword : keywords) {
            String path = "/keywordstool";
            String method = "GET";
            String encodedKeyword = "";
            try {
                encodedKeyword = java.net.URLEncoder.encode(keyword, StandardCharsets.UTF_8.name());
            } catch (Exception e) {
            }
            String urlString = BASE_URL + path + "?hintKeywords=" + encodedKeyword + "&showDetail=1";
            java.net.URI uri = null;
            try {
                uri = new java.net.URI(urlString);
            } catch (Exception e) {
            }

            HttpEntity<String> entity = new HttpEntity<>(getHeaders(method, path));

            try {
                ResponseEntity<String> response = restTemplate.exchange(uri, HttpMethod.GET, entity, String.class);
                System.out.println("Status: " + response.getStatusCode());
                System.out.println("Location: " + response.getHeaders().getLocation());
                System.out.println("Body: " + response.getBody());
                if (response.getStatusCode().is2xxSuccessful()) {
                    JsonNode root = objectMapper.readTree(response.getBody());
                    JsonNode keywordList = root.path("keywordList");

                    if (keywordList.isArray()) {
                        for (JsonNode item : keywordList) {
                            allData.add(parseItem(item, keyword, collectedAt));
                        }
                    }
                }
                // 0.2s delay to prevent API overload
                Thread.sleep(200);
            } catch (Exception e) {
                System.err.println("Error fetching data for keyword: " + keyword + " - " + e.getMessage());
            }
        }

        return allData;
    }

    private KeywordResponseDto parseItem(JsonNode item, String originalKeyword, String collectedAt) {
        JsonNode pcQcNode = item.path("monthlyPcQcCnt");
        JsonNode mobileQcNode = item.path("monthlyMobileQcCnt");

        int pcQcNum = pcQcNode.isNumber() ? pcQcNode.asInt() : 0;
        int mobileQcNum = mobileQcNode.isNumber() ? mobileQcNode.asInt() : 0;
        int totalQc = pcQcNum + mobileQcNum;

        return KeywordResponseDto.builder()
                .originalKeyword(originalKeyword)
                .relKeyword(item.path("relKeyword").asText(""))
                .totalQc(totalQc)
                .monthlyPcQcCnt(pcQcNode.isNumber() ? pcQcNode.asInt() : pcQcNode.asText())
                .monthlyMobileQcCnt(mobileQcNode.isNumber() ? mobileQcNode.asInt() : mobileQcNode.asText())
                .monthlyAvePcClkCnt(item.path("monthlyAvePcClkCnt").asDouble(0))
                .monthlyAveMobileClkCnt(item.path("monthlyAveMobileClkCnt").asDouble(0))
                .monthlyAvePcCtr(item.path("monthlyAvePcCtr").asDouble(0))
                .monthlyAveMobileCtr(item.path("monthlyAveMobileCtr").asDouble(0))
                .compIdx(item.path("compIdx").asText(""))
                .plAvgDepth(item.path("plAvgDepth").asText(""))
                .collectedAt(collectedAt)
                .build();
    }
}
