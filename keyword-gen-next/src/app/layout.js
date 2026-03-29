import './globals.css';

export const metadata = {
    title: 'Keyword GEN',
    description: 'Naver Search Keyword Analysis Tool',
};

export default function RootLayout({ children }) {
    return (
        <html lang="ko">
            <body>{children}</body>
        </html>
    );
}
