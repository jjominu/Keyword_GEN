export async function POST(request) {
    try {
        const requestDto = await request.json();

        const CLIENT_ID = process.env.NAVER_DATALAB_CLIENT_ID || "6V1fI8CLBcC6WBj4WDzq";
        const CLIENT_SECRET = process.env.NAVER_DATALAB_CLIENT_SECRET || "G0g1duiCvR";
        const API_URL = "https://openapi.naver.com/v1/datalab/search";

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'X-Naver-Client-Id': CLIENT_ID,
                'X-Naver-Client-Secret': CLIENT_SECRET,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestDto),
        });

        if (response.ok) {
            const data = await response.json();
            return new Response(JSON.stringify(data), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        } else {
            const errorText = await response.text();
            console.error("Naver Datalab API Error:", response.status, errorText);
            return new Response(JSON.stringify({ error: "Naver Datalab API Error" }), { status: response.status });
        }
    } catch (error) {
        console.error("Exception calling Naver Datalab API:", error);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
    }
}
