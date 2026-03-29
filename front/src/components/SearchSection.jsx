import React from 'react';

const SearchSection = ({ inputText, handleInputChange, handleCollect, isLoading }) => {
    return (
        <div className="search-section-wrapper">
            <div className="search-section">
                <input
                    type="text"
                    className="main-search-input"
                    placeholder="검색할 키워드 입력"
                    value={inputText}
                    onChange={handleInputChange}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleCollect();
                        }
                    }}
                />
                <button className="add-btn">+</button>
                <button className="analyze-btn" onClick={handleCollect} disabled={isLoading}>
                    {isLoading ? '수집중...' : '분석하기'}
                </button>
            </div>
        </div>
    );
};

export default SearchSection;
