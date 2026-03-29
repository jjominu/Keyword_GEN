import crypto from 'crypto';

export async function POST(request) {
    try {
        const keywords = await request.json();
        if (!Array.isArray(keywords)) {
            return new Response(JSON.stringify({ error: "Invalid input" }), { status: 400 });
        }

        const API_KEY = process.env.NAVER_AD_API_KEY || "01000000006f9cbc5987da003287dcbfdcf7aba9d46ea27710750c9acff264e6f1be35d82f";
        const SECRET_KEY = process.env.NAVER_AD_SECRET_KEY || "AQAAAABvnLxZh9oAMofcv9z3q6nUgTYurLHb7D6+sdVrtlxcxA==";
        const CUSTOMER_ID = process.env.NAVER_AD_CUSTOMER_ID || "3482891";
        const BASE_URL = "https://api.searchad.naver.com";

        const allData = [];
        const collectedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);

        for (const keyword of keywords) {
            const path = "/keywordstool";
            const method = "GET";
            const timestamp = Date.now().toString();
            const message = `${timestamp}.${method}.${path}`;
            const signature = crypto.createHmac('sha256', SECRET_KEY).update(message).digest('base64');

            const url = `${BASE_URL}${path}?hintKeywords=${encodeURIComponent(keyword)}&showDetail=1`;

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'X-Timestamp': timestamp,
                    'X-API-KEY': API_KEY,
                    'X-Customer': CUSTOMER_ID,
                    'X-Signature': signature,
                }
            });

            if (response.ok) {
                const data = await response.json();
                const keywordList = data.keywordList || [];

                for (const item of keywordList) {
                    const pcQcNum = typeof item.monthlyPcQcCnt === 'number' ? item.monthlyPcQcCnt : 0;
                    const mobileQcNum = typeof item.monthlyMobileQcCnt === 'number' ? item.monthlyMobileQcCnt : 0;
                    const totalQc = pcQcNum + mobileQcNum;

                    allData.push({
                        originalKeyword: keyword,
                        relKeyword: item.relKeyword || "",
                        totalQc: totalQc,
                        monthlyPcQcCnt: item.monthlyPcQcCnt,
                        monthlyMobileQcCnt: item.monthlyMobileQcCnt,
                        monthlyAvePcClkCnt: item.monthlyAvePcClkCnt || 0,
                        monthlyAveMobileClkCnt: item.monthlyAveMobileClkCnt || 0,
                        monthlyAvePcCtr: item.monthlyAvePcCtr || 0,
                        monthlyAveMobileCtr: item.monthlyAveMobileCtr || 0,
                        compIdx: item.compIdx || "",
                        plAvgDepth: item.plAvgDepth || "",
                        collectedAt: collectedAt
                    });
                }
            } else {
                console.error(`Error fetching keyword ${keyword}: ${response.status} ${response.statusText}`);
            }

            // Delay to avoid rate limits
            await new Promise(resolve => setTimeout(resolve, 200));
        }

        return new Response(JSON.stringify(allData), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error("Error in keywords API:", error);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
    }
}
