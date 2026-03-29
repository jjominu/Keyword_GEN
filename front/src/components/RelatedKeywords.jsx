import React from 'react';

const RelatedKeywords = ({ results, inputText, setInputText, handleCollect }) => {
    return (
        <div className="card-box" style={{ width: '240px', flexShrink: 0 }}>
            <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '12px', marginBottom: '12px' }}>연관 검색어</h3>
            {results.length > 0 ? (
                <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                    {results
                        .filter(r => r.relKeyword !== inputText)
                        .slice(0, 10)
                        .map((row, idx) => (
                            <li key={idx} style={{ display: 'flex', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid #f3f4f6', cursor: 'pointer' }}
                                onClick={() => {
                                    setInputText(row.relKeyword);
                                    setTimeout(() => handleCollect(), 0);
                                }}
                            >
                                <span style={{ fontWeight: '700', color: '#6b7280', minWidth: '24px', fontSize: '0.9rem' }}>{idx + 1}.</span>
                                <span style={{ color: '#1f2937', fontSize: '0.9rem', fontWeight: '500', ':hover': { color: '#3b82f6' } }}
                                    onMouseEnter={e => e.target.style.color = '#3b82f6'}
                                    onMouseLeave={e => e.target.style.color = '#1f2937'}
                                >
                                    {row.relKeyword}
                                </span>
                            </li>
                        ))}
                </ol>
            ) : (
                <div style={{ display: 'flex', height: '180px', justifyContent: 'center', alignItems: 'center', color: '#9ca3af', fontSize: '0.9rem' }}>
                    연관 검색어 없음
                </div>
            )}
        </div>
    );
};

export default RelatedKeywords;
