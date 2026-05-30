import './globals.css';

export const metadata = {
  title: 'Financial AI Analyzer Pro',
  description: 'تحليل مالي ذكي باستخدام الذكاء الاصطناعي',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-tajawal antialiased">
        {children}
      </body>
    </html>
  );
}
