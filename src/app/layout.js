// src/app/layout.js
import { Inter, Tajawal } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
});

export const metadata = {
  title: 'روكا | منصة تعلم تفاعلية - جسم الإنسان والخلايا',
  description: 'منصة تعليمية تفاعلية لتعليم أجزاء جسم الإنسان وعلوم الخلايا بطريقة مبسطة وجذابة',
  keywords: 'تعليم, خلايا, جسم الإنسان, بيولوجيا, منصة تعلم',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body className="font-(family-name:--font-tajawal) antialiased">
        <nav className="bg-white/70 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8 space-x-reverse">
                <Link href="/" className="text-2xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  روكا
                </Link>
                <div className="hidden md:flex space-x-6 space-x-reverse">
                  <Link href="/unit" className="text-gray-700 hover:text-blue-600 transition px-3 py-2 rounded-lg hover:bg-blue-50">الدرس</Link>
                  <Link href="/exam" className="text-gray-700 hover:text-blue-600 transition px-3 py-2 rounded-lg hover:bg-blue-50">اختبار</Link>
                  <Link href="/about" className="text-gray-700 hover:text-blue-600 transition px-3 py-2 rounded-lg hover:bg-blue-50">عن المنصة</Link>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">🧬 تعلم ممتع</span>
              </div>
            </div>
          </div>
        </nav>
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-white/50 backdrop-blur-sm border-t border-gray-200 py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 text-sm">
            © 2025 روكا | منصة تعليمية تفاعلية لعلوم الحياة
          </div>
        </footer>
      </body>
    </html>
  );
}