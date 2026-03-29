package com.keyword.gen.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DatalabTrendResponseDto {
    private String startDate;
    private String endDate;
    private String timeUnit;
    private List<Result> results;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Result {
        private String title;
        private List<String> keywords;
        private List<TrendRatioData> data;
    }

    @lombok.Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TrendRatioData {
        private String period;
        private double ratio;
    }
}
