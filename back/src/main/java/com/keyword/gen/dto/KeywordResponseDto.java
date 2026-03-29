package com.keyword.gen.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class KeywordResponseDto {
    private String originalKeyword;
    private String relKeyword;
    private Integer totalQc;
    private Object monthlyPcQcCnt; // Can be string "< 10" or number
    private Object monthlyMobileQcCnt; // Can be string "< 10" or number
    private Object monthlyAvePcClkCnt;
    private Object monthlyAveMobileClkCnt;
    private Object monthlyAvePcCtr;
    private Object monthlyAveMobileCtr;
    private String compIdx;
    private String plAvgDepth;
    private String collectedAt;
}
