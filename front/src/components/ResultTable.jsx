import React from 'react';

const ResultTable = ({ results, generateAndDownloadCsv }) => {
    if (results.length === 0) return null;

    return (
        <div className="results-container card-box">
            <div className="results-header">
                <h3>조회 결과 <span className="result-count">(총 {results.length}건)</span></h3>
                <button className="csv-download-btn" onClick={generateAndDownloadCsv}>📥 CSV 저장</button>
            </div>
            <div className="table-wrapper">
                <table className="results-table">
                    <thead>
                        <tr>
                            <th style={{ width: '40px', textAlign: 'center' }}>#</th>
                            <th>연관키워드</th>
                            <th>요 검색수</th>
                            <th>PC 검색수</th>
                            <th>모바일 검색수</th>
                            <th>경쟁정도</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.slice(0, 50).map((row, idx) => (
                            <tr key={idx}>
                                <td style={{ textAlign: 'center', fontWeight: '700', color: '#6b7280' }}>{idx + 1}</td>
                                <td>{row.relKeyword}</td>
                                <td className="number-cell">{row.totalQc.toLocaleString()}</td>
                                <td className="number-cell">{row.monthlyPcQcCnt}</td>
                                <td className="number-cell">{row.monthlyMobileQcCnt}</td>
                                <td>
                                    <span className={`badge ${row.compIdx === '높음' ? 'high' : row.compIdx === '중간' ? 'medium' : 'low'}`}>
                                        {row.compIdx}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResultTable;
