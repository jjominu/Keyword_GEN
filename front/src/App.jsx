import { useState } from 'react';
import Header from './components/Header';
import SearchSection from './components/SearchSection';
import MetricCards from './components/MetricCards';
import TrendChart from './components/TrendChart';
import RelatedKeywords from './components/RelatedKeywords';
import ResultTable from './components/ResultTable';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('나이키');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [trendData, setTrendData] = useState([]);

  // 기본적으로 오늘부터 한달 전으로 초기 세팅
  const initialEndDate = new Date();
  const initialStartDate = new Date();
  initialStartDate.setMonth(initialStartDate.getMonth() - 1);
  const formatDate = (d) => {
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();
    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    return [year, month, day].join('-');
  };

  const [startDate, setStartDate] = useState(formatDate(initialStartDate));
  const [endDate, setEndDate] = useState(formatDate(initialEndDate));

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const handleCollect = async () => {
    const rawText = inputText.trim();
    if (!rawText) {
      alert("검색할 키워드를 입력해주세요!");
      return;
    }

    const keywordList = rawText.split(/[\n,]/).map(k => k.trim()).filter(k => k);
    setIsLoading(true);
    setResults([]);
    setTrendData([]);

    try {
      // 1. Get Keyword Analysis
      const response = await fetch('http://localhost:8080/api/keywords', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(keywordList),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data && data.length > 0) {
        const sortedData = data.sort((a, b) => b.totalQc - a.totalQc);
        setResults(sortedData);
      } else {
        alert('수집된 결과가 없습니다.');
      }

      // 2. Get Trend Data for the Top Keywords (Max 5 for Datalab API Groups)
      const topKeywords = data ? data.sort((a, b) => b.totalQc - a.totalQc).slice(0, 5).map(r => r.originalKeyword) : keywordList.slice(0, 5);

      const trendRequest = {
        startDate: startDate,
        endDate: endDate,
        timeUnit: "date",
        keywordGroups: topKeywords.map(kw => ({
          groupName: kw,
          keywords: [kw]
        })),
        device: "pc",
        ages: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"],
        gender: "f" // Can make these dynamic later
      };

      const trendResponse = await fetch('http://localhost:8080/api/trend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trendRequest)
      });

      if (trendResponse.ok) {
        const trendResult = await trendResponse.json();
        // Transform naver output to Recharts format: 
        // [ { period: '2023-01-01', KeywordA: 34.5, KeywordB: 22.1 }, ... ]
        if (trendResult && trendResult.results) {
          const chartDataMap = {};
          trendResult.results.forEach(group => {
            const groupName = group.title;
            if (group.data) {
              group.data.forEach(d => {
                if (!chartDataMap[d.period]) {
                  chartDataMap[d.period] = { period: d.period };
                }
                chartDataMap[d.period][groupName] = d.ratio;
              });
            }
          });
          const formattedChartData = Object.values(chartDataMap).sort((a, b) => a.period.localeCompare(b.period));
          setTrendData(formattedChartData);
        }
      }

    } catch (error) {
      console.error("Error fetching data:", error);
      alert('오류가 발생했습니다: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const generateAndDownloadCsv = () => {
    const data = results;
    const headers = [
      "원키워드", "연관키워드", "총검색수(PC+모바일)", "월간검색수(PC)", "월간검색수(모바일)",
      "월평균클릭수(PC)", "월평균클릭수(모바일)", "월평균클릭률(PC)", "월평균클릭률(모바일)",
      "경쟁정도", "월평균노출순위", "수집일시"
    ];

    const csvContent = [
      headers.join(','),
      ...data.map(row => [
        `"${row.originalKeyword || ''}"`,
        `"${row.relKeyword || ''}"`,
        row.totalQc,
        row.monthlyPcQcCnt,
        row.monthlyMobileQcCnt,
        row.monthlyAvePcClkCnt,
        row.monthlyAveMobileClkCnt,
        row.monthlyAvePcCtr,
        row.monthlyAveMobileCtr,
        `"${row.compIdx || ''}"`,
        `"${row.plAvgDepth || ''}"`,
        `"${row.collectedAt || ''}"`
      ].join(','))
    ].join('\n');

    const BOM = "\uFEFF";
    const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });

    const now = new Date();
    const dateStr = now.getFullYear().toString() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') + '_' +
      String(now.getHours()).padStart(2, '0') +
      String(now.getMinutes()).padStart(2, '0') +
      String(now.getSeconds()).padStart(2, '0');
    const filename = `keyword_results_${dateStr}.csv`;

    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="app-container">
      <Header />

      {/* Main Content */}
      <main className="main-content">

        <SearchSection
          inputText={inputText}
          handleInputChange={handleInputChange}
          handleCollect={handleCollect}
          isLoading={isLoading}
        />

        {/* Dashboard Content With Ads wrapping */}
        <div className="dashboard-layout-wrapper">
          {/* Left Ad Space */}
          <div className="ad-space left-ad">
            <div className="ad-placeholder">Left Ad Dummy</div>
          </div>

          {/* Center Dashboard Content */}
          <div className="dashboard-content">
            {/* Left Column (Main Metrics) */}
            <div className="left-metrics">
              <MetricCards inputText={inputText} />

              {/* Chart + Related Keywords side by side */}
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginTop: '1.5rem' }}>
                <TrendChart
                  startDate={startDate}
                  endDate={endDate}
                  setStartDate={setStartDate}
                  setEndDate={setEndDate}
                  trendData={trendData}
                />
                <RelatedKeywords
                  results={results}
                  inputText={inputText}
                  setInputText={setInputText}
                  handleCollect={handleCollect}
                />
              </div>

              {/* Actual Result Table (Functional part) */}
              <div style={{ marginTop: '1.5rem' }}>
                <ResultTable results={results} generateAndDownloadCsv={generateAndDownloadCsv} />
              </div>
            </div>
          </div> {/* dashboard-content 닫기 */}

          {/* 오른쪽 광고 영역 (wrapper 안으로 이동) */}
          <div className="ad-space right-ad">
            <div className="ad-placeholder">Right Ad Dummy</div>
          </div>

        </div> {/* dashboard-layout-wrapper 닫기 */}
      </main>
    </div>
  );
}

export default App;