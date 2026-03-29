import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

const TrendChart = ({ startDate, endDate, setStartDate, setEndDate, trendData }) => {
    return (
        <div className="chart-section card-box" style={{ flex: 1, minWidth: 0 }}>
            <div className="chart-header">
                <div className="chart-title-group">
                    <h3>연관 검색어 트렌드</h3>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                    <label style={{ color: '#6b7280', fontWeight: '600' }}>시작</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        style={{ padding: '0.35rem 0.6rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.85rem' }}
                    />
                    <span style={{ color: '#9ca3af' }}>~</span>
                    <label style={{ color: '#6b7280', fontWeight: '600' }}>종료</label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        style={{ padding: '0.35rem 0.6rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.85rem' }}
                    />
                </div>
            </div>
            <div className="chart-body" style={{ height: '280px', background: '#fff', borderRadius: '8px', padding: '10px' }}>
                {trendData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="period" tick={{ fontSize: 11 }} tickMargin={8} minTickGap={20} />
                            <YAxis tick={{ fontSize: 11 }} />
                            <Tooltip />
                            {Object.keys(trendData[0] || {}).filter(k => k !== 'period').map((groupName, idx) => (
                                <Line
                                    key={groupName}
                                    type="monotone"
                                    dataKey={groupName}
                                    stroke={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]}
                                    strokeWidth={2}
                                    dot={{ r: 2 }}
                                    activeDot={{ r: 5 }}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <div style={{ display: 'flex', height: '100%', justifyContent: 'center', alignItems: 'center', color: '#9ca3af' }}>
                        데이터가 없습니다. 분석하기를 눌러주세요.
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrendChart;
