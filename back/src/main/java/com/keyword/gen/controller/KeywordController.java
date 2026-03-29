package com.keyword.gen.controller;

import com.keyword.gen.dto.DatalabTrendRequestDto;
import com.keyword.gen.dto.DatalabTrendResponseDto;
import com.keyword.gen.dto.KeywordResponseDto;
import com.keyword.gen.service.NaverDatalabApiService;
import com.keyword.gen.service.NaverSearchApiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class KeywordController {

    private final NaverSearchApiService naverSearchApiService;
    private final NaverDatalabApiService naverDatalabApiService;

    @Autowired
    public KeywordController(NaverSearchApiService naverSearchApiService,
            NaverDatalabApiService naverDatalabApiService) {
        this.naverSearchApiService = naverSearchApiService;
        this.naverDatalabApiService = naverDatalabApiService;
    }

    @PostMapping("/keywords")
    public List<KeywordResponseDto> getKeywordData(@RequestBody List<String> keywords) {
        return naverSearchApiService.fetchKeywordData(keywords);
    }

    @PostMapping("/trend")
    public DatalabTrendResponseDto getTrendData(@RequestBody DatalabTrendRequestDto requestDto) {
        return naverDatalabApiService.fetchTrendData(requestDto);
    }
}
