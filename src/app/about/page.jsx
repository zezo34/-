// src/app/about/page.jsx
export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">🌟 عن منصة روكا التعليمية</h1>
        <div className="h-1 w-20 bg-blue-500 mx-auto mt-3 rounded-full"></div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-8 space-y-6">
        <p className="text-lg text-gray-700 leading-relaxed">
          منصة <strong>روكا</strong> هي بيئة تعليمية تفاعلية مصممة خصيصاً لتعليم طلاب العلوم ومادة الأحياء بطريقة عصرية وممتعة، مع التركيز على موضوع <strong>أجزاء جسم الإنسان وعلوم الخلايا</strong>.
        </p>
        
        <div className="bg-blue-50 p-6 rounded-xl">
          <h2 className="text-2xl font-bold text-blue-700 mb-3">🎯 رؤيتنا</h2>
          <p>تحويل المفاهيم العلمية المجردة إلى تجربة بصرية وتفاعلية تجعل الطالب شغوفاً بالتعلم، ومساعدته على تحقيق الأهداف التعليمية التالية:</p>
          <ul className="list-disc list-inside mt-3 space-y-1 pr-5">
            <li>التعرف على أجزاء جسم الإنسان كنظام متكامل.</li>
            <li>فهم ماهية الخلية ودورها كوحدة بناء.</li>
            <li>التمييز بين أشكال وأحجام الخلايا المختلفة.</li>
            <li>إدراك وظيفة غشاء الخلية والتركيب الدقيق للخلية.</li>
            <li>مقارنة أوجه الاختلاف بين الخلايا النباتية والحيوانية وخلايا الدم.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-blue-700 mb-3">📖 محتوى الدرس</h2>
          <p>يقدم القسم التعليمي شرحاً وافياً عن الخلايا: شكلها، أحجامها، خصائص الكائنات وحيدة الخلية وعديدة الخلايا، مع أمثلة من جسم الإنسان (كرات الدم الحمراء والبيضاء). كما يتضمن شرحاً لدور غشاء الخلية وكيف تحافظ الخلية على توازنها.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 pt-4">
          <div className="border border-gray-200 rounded-xl p-4 text-center">
            <span className="text-3xl">🧪</span>
            <h3 className="font-bold">اختبار تفاعلي</h3>
            <p className="text-sm text-gray-600">أسئلة متنوعة لقياس الفور والقدرة على الاستيعاب</p>
          </div>
          <div className="border border-gray-200 rounded-xl p-4 text-center">
            <span className="text-3xl">📱</span>
            <h3 className="font-bold">تصميم عصري</h3>
            <p className="text-sm text-gray-600">متجاوب مع جميع الأجهزة ويدعم اللغة العربية الكاملة RTL</p>
          </div>
        </div>
        
        <p className="text-gray-500 text-sm text-center pt-6 border-t">تم تطوير المنصة باستخدام Next.js و Tailwind CSS لتجربة تعلم فائقة السرعة والجمال.</p>
      </div>
    </div>
  );
}