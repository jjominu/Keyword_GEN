import React from 'react';

const MetricCards = ({ inputText }) => {
    return (
        <>
            <div className="keyword-header">
                <div className="keyword-title-box">
                    <h2>카테고리 <span>{inputText || '키워드'}</span></h2>
                </div>
                <div className="ai-tag">✨ AI 검색어 카테고리 자동 분류 시스템은 현재 베타 서비스 중입니다. 특별하게 할 수 있습니다.</div>
            </div>
        </>
    );
};

export default MetricCards;
