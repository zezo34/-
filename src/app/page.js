import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Hero section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm mb-6">
          <span>📚</span> 
          <span>الهدف العام: أن يتعرف الطالب على أجزاء جسم الإنسان</span>
        </div>
        <h1 className="text-5xl font-bold bg-linear-to-r from-gray-900 to-blue-800 bg-clip-text text-transparent mb-6">
          رحلة داخل جسم الإنسان
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          اكتشف عالم الخلايا المذهل وتعلم كيف يعمل جسم الإنسان كنظام متكامل
        </p>
        <div className="flex gap-4 justify-center mt-8">
          <Link href="/unit" className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-md">
            ابدأ التعلم الآن
          </Link>
          <Link href="/exam" className="px-6 py-3 bg-white text-blue-600 rounded-xl border border-blue-200 hover:bg-blue-50 transition">
            اختبر معلوماتك
          </Link>
        </div>
      </div>

      {/* Features preview */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center">
          <div className="text-4xl mb-4">🔬</div>
          <h3 className="text-xl font-bold mb-2">الخلية كوحدة بناء</h3>
          <p className="text-gray-600">تعرف على الخلية باعتبارها اللبنة الأساسية لكل الكائنات الحية</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center">
          <div className="text-4xl mb-4">🔄</div>
          <h3 className="text-xl font-bold mb-2">تنوع الخلايا</h3>
          <p className="text-gray-600">اكتشف أشكال وأحجام الخلايا المختلفة في جسم الإنسان والطبيعة</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center">
          <div className="text-4xl mb-4">🧠</div>
          <h3 className="text-xl font-bold mb-2">أنظمة متكاملة</h3>
          <p className="text-gray-600">تعلم كيف تعمل الأصغر (الخلايا) معاً للحفاظ على صحة الإنسان</p>
        </div>
      </div>
    </div>
  );
}