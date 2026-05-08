export default function UnitPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">🧬 جسم الإنسان: رحلة إلى عالم الخلايا</h1>
        <div className="h-1 w-24 bg-blue-500 mx-auto rounded-full"></div>
        <p className="text-gray-500 mt-4">اكتشف كيف تتعاون تريليونات الخلايا لتمنحك الحياة والصحة</p>
      </div>

      {/* الهدف العام */}
      <div className="lesson-card p-6 mb-8">
        <h2 className="text-2xl font-bold text-blue-700 mb-3 flex items-center gap-2">🎯 الهدف العام</h2>
        <p className="text-lg text-gray-700 leading-relaxed">أن يتعرف الطالب على أجزاء جسم الإنسان، ويدرك أن الخلية هي الوحدة الأساسية للحياة، ويفهم كيف تعمل الخلايا معاً لتكوين الأنسجة والأعضاء والأجهزة.</p>
      </div>

      {/* أهداف الدرس - شبكة */}
      <div className="lesson-card p-6 mb-8">
        <h2 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">📌 أهداف الدرس</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="objective-badge">🔹 يوضح الطالب ماهية الخلية في سطرين</div>
          <div className="objective-badge">🔹 يوضح الطالب أشكال تواجد الخلية</div>
          <div className="objective-badge">🔹 يدرك الطالب مما يتكون جسم الإنسان</div>
          <div className="objective-badge">🔹 يذكر دور غشاء الخلية في الحفاظ على توازنها</div>
          <div className="objective-badge">🔹 يعرف الطالب أوجه الاختلاف بين الخلايا</div>
          <div className="objective-badge">🔹 يقارن بين الكائنات وحيدة الخلية وعديدة الخلايا</div>
        </div>
      </div>

      {/* صورة توضيحية عامة: جسم الإنسان */}
     <div className="mb-8">
  <img 
    src="https://1.bp.blogspot.com/-kMer-_KXpYg/W0m9gmOzeoI/AAAAAAAAAKY/ApOJBYZhNdQ3mxRPRomD8DFsVZag-srPQCK4BGAYYCw/s1600/%25D8%25B5%25D9%2588%25D8%25B1%25D8%25A92.png" 
    alt="جسم الإنسان"
    className="mx-auto block rounded-xl shadow-md w-full max-w-md"
  />
  <p className="text-center text-gray-500 mt-2">شرح الصورة</p>
</div>

      {/* الخلية كنظام - موسع */}
      <div className="lesson-card p-6 mb-8">
        <h2 className="text-2xl font-bold text-blue-700 mb-3">🔬 الخلية: وحدة الحياة الأساسية</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-3"><strong>تعريف الخلية:</strong> هي أصغر وحدة حية قادرة على أداء جميع العمليات الحيوية مثل النمو، التكاثر، التغذية، والاستجابة للمؤثرات.</p>
            <p className="text-gray-700 leading-relaxed">توجد الخلايا إما ككائنات وحيدة الخلية (مثل البكتيريا والأميبا) أو ضمن كائنات عديدة الخلايا (مثل الإنسان، الحيوان، النبات).</p>
          </div>
           <div className="mb-8">
  <img 
    src="https://tse1.mm.bing.net/th/id/OIP.yLQTvMDwcWNusuMuEhpD_QHaGP?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" 
    alt="خلية حيوانية "
    className="mx-auto block rounded-xl shadow-md w-full max-w-md"
  />
  <p className="text-center text-gray-500 mt-2">شرح الصورة</p>
</div>


        </div>
      </div>

      {/* شكل الخلية وحجمها (مع صور مقارنة) */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-blue-700 mb-3">🧫 أشكال الخلايا</h3>
          <p className="text-gray-700">تختلف أشكال الخلايا حسب وظيفتها:</p>
          <ul className="list-disc pr-5 space-y-1 mt-2 text-gray-700">
            <li>خلية عصبية: طويلة جداً لنقل الإشارات.</li>
            <li>خلية دم حمراء: مقعرة القرص لنقل الأكسجين.</li>
            <li>خلية عضلية: مغزلية للانقباض والانبساط.</li>
            <li>خلية جلد: مسطحة للحماية.</li>
          </ul>
</div>


        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-blue-700 mb-3">📏 أحجام الخلايا</h3>
          <ul className="list-disc pr-5 space-y-2 text-gray-700">
            <li><strong>كبيرة جداً:</strong> بيضة النعام (قطرها 15 سم) – خلية واحدة ضخمة.</li>
            <li><strong>صغيرة:</strong> معظم خلايا جسم الإنسان (10-100 ميكرومتر).</li>
            <li><strong>صغيرة جداً:</strong> البكتيريا (1-5 ميكرومتر) تكون أصغر من الخلايا النباتية والحيوانية عادةً.</li>
          </ul>
          <div className="bg-blue-50 p-3 rounded-lg mt-3 text-center text-blue-800">الميكرومتر = جزء من المليون من المتر</div>
         <img 
    src="https://static.webteb.net/images/content/tbl_articles_article_27130_9235f28cade-f53e-4ed3-be3b-9640bd918a6b.jpg" 
    alt="خلية حيوانية "
    className="mx-auto block rounded-xl shadow-md w-full max-w-md"
  />
  <p className="text-center text-gray-500 mt-2">شرح الصورة</p>

        </div>
      </div>

      {/* الكائنات وحيدة الخلية وعديدة الخلايا مع صور */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-green-700 mb-3">🦠 كائنات وحيدة الخلية</h3>
          <p>تتكون من خلية واحدة تؤدي جميع الوظائف الحيوية. أمثلة:</p>
          <ul className="list-disc pr-5 mt-2">
            <li>البكتيريا (مثل الإشريكية القولونية).</li>
            <li>الأميبا (تتحرك وتتغذى بواسطة الأقدام الكاذبة).</li>
            <li>الباراميسيوم (يسبح بواسطة الأهداب).</li>
          </ul>
          
<img 
    src="https://i.pinimg.com/474x/39/41/0f/39410f6b5ff8d0d16704657b0013d896.jpg" 
    alt="خلية حيوانية "
    className="mx-auto block rounded-xl shadow-md w-full max-w-md"
  />
  <p className="text-center text-gray-500 mt-2">شرح الصورة</p>

        </div>
        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-green-700 mb-3">🌳 كائنات عديدة الخلايا</h3>
          <p>تتكون أجسامها من تريليونات الخلايا المتخصصة التي تعمل معاً. أمثلة:</p>
          <ul className="list-disc pr-5 mt-2">
            <li>الإنسان – يحتوي على أكثر من 30 تريليون خلية.</li>
            <li>الحيوانات (القط، الكلب، الطيور).</li>
            <li>النباتات (شجرة البلوط تحتوي على خلايا نباتية).</li>
          </ul>
          
        </div>
      </div>

      {/* أوجه الاختلاف بين الخلايا ودور غشاء الخلية */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-blue-700 mb-3">🔄 أوجه الاختلاف بين الخلايا</h3>
          <ul className="space-y-2 text-gray-700 pr-5 list-disc">
            <li><strong>الشكل:</strong> خلية عصبية طويلة، خلية دم حمراء مقعرة، خلية عضلية مغزلية.</li>
            <li><strong>الحجم:</strong> خلية بيضة ضخمة (نعام) مقابل بكتيريا مجهرية.</li>
            <li><strong>وجود النواة:</strong> خلايا الدم الحمراء بدون نواة، بينما معظم الخلايا الأخرى لها نواة.</li>
            <li><strong>الوظيفة:</strong> خلية عصبية تنقل إشارات، خلية عضلية تنقبض، خلية دم بيضاء تدافع.</li>
            <li><strong>التركيب:</strong> الخلية النباتية لها جدار خلوي وبلاستيدات خضراء، الحيوانية لا.</li>
          </ul>
        </div>
        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-blue-700 mb-3">🛡️ دور غشاء الخلية في التوازن</h3>
          <p className="text-gray-700 leading-relaxed">غشاء الخلية هو حاجز انتقائي رقيق يحيط بالخلية. وظائفه الرئيسية:</p>
          <ul className="list-disc pr-5 mt-2">
            <li>ينظم مرور المواد: يسمح بدخول الأكسجين والمواد الغذائية، ويمنع دخول السموم.</li>
            <li>يخرج الفضلات وثاني أكسيد الكربون.</li>
            <li>يحافظ على الضغط الأسموزي داخل الخلية.</li>
            <li>يتكون من طبقة ثنائية من الدهون والبروتينات.</li>
          </ul>
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Cell_membrane_detailed_diagram_4.svg/640px-Cell_membrane_detailed_diagram_4.svg.png" alt="رسم توضيحي لغشاء الخلية" className="mt-3 rounded-lg" />
        </div>
      </div>

      {/* أنواع خلايا الدم + أنظمة الجسم */}
      <div className="lesson-card p-6 mb-8">
        <h2 className="text-2xl font-bold text-blue-700 mb-4 flex items-center gap-2">🩸 أنواع الخلايا في دم الإنسان</h2>
        <img 
    src="https://folderat.com/pictures/health/1/546938.jpg" 
    
    className="mx-auto block rounded-xl shadow-md w-full max-w-md"
  />
        <div className="flex flex-wrap justify-center gap-8">
          
          <div className="text-center max-w-37.5">
            
            <p className="font-bold mt-2">خلايا دم حمراء</p>
            <p className="text-sm text-gray-600">تنقل الأكسجين، لا نواة، مقعرة.</p>
          </div>
          <div className="text-center max-w-37.5">
            
            <p className="font-bold mt-2">خلايا دم بيضاء</p>
            <p className="text-sm text-gray-600">تدافع عن الجسم، لها نواة متعددة الأشكال.</p>
          </div>
          <div className="text-center max-w-37.5">
           
            <p className="font-bold mt-2">صفائح دموية</p>
            <p className="text-sm text-gray-600">تجلط الدم وإيقاف النزيف.</p>
          </div>
        </div>
      </div>

      {/* من الخلية إلى الكائن الحي - التسلسل الهرمي */}
      <div className="lesson-card p-6 mb-8">
        <h2 className="text-2xl font-bold text-blue-700 mb-3">🏗️ من الخلية إلى الكائن الحي</h2>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <div><span className="block text-3xl">🔬</span><span>خلية</span></div>
          <div className="text-2xl">→</div>
          <div><span className="block text-3xl">🧱</span><span>نسيج</span></div>
          <div className="text-2xl">→</div>
          <div><span className="block text-3xl">❤️</span><span>عضو</span></div>
          <div className="text-2xl">→</div>
          <div><span className="block text-3xl">⚙️</span><span>جهاز</span></div>
          <div className="text-2xl">→</div>
          <div><span className="block text-3xl">🧍</span><span>كائن حي</span></div>
        </div>
        <p className="text-gray-600 text-center mt-4">جسم الإنسان: خلايا ← أنسجة ← أعضاء ← أجهزة (مثل الجهاز الهضمي، العصبي، الدوري) ← الكائن المتكامل.</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Levels_of_Organization_%28human%29.svg/1024px-Levels_of_Organization_%28human%29.svg.png" alt="مستويات التنظيم في جسم الإنسان" className="mt-4 rounded-lg w-full" />
      </div>

      {/* مقارنة سريعة بين الخلية النباتية والحيوانية */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-green-700 mb-2">🌿 الخلية النباتية</h3>
          <ul className="list-disc pr-5">
            <li>جدار خلوي سيلولوزي</li>
            <li>بلاستيدات خضراء (البناء الضوئي)</li>
            <li>فجوة عصارية كبيرة</li>
            <li>شكل منتظم (مستطيل أو مضلع)</li>
          </ul>
        </div>
        <div className="lesson-card p-6">
          <h3 className="text-xl font-bold text-orange-700 mb-2">🐕 الخلية الحيوانية</h3>
          <ul className="list-disc pr-5">
            <li>لا جدار خلوي (غشاء فقط)</li>
            <li>لا بلاستيدات خضراء</li>
            <li>فجوات صغيرة متعددة</li>
            <li>شكل غير منتظم مستدير</li>
          </ul>
        </div>
      </div>

      {/* ملخص ختامي */}
      <div className="bg-linear-to-r from-indigo-50 to-blue-50 p-6 rounded-2xl border border-indigo-100">
        <h3 className="text-xl font-bold text-indigo-700 mb-2">📘 خلاصة الدرس</h3>
        <p className="text-gray-700">الخلية هي أساس الحياة. تفهم تركيب الخلية ووظائفها يساعدنا على فهم أجسامنا وأمراضها. من خلية واحدة إلى كائن معقد، يبقى التعاون بين الخلايا هو سر الصحة والحياة.</p>
        <div className="mt-4 flex justify-center gap-4">
          <span className="text-2xl">🧫</span>
          <span className="text-2xl">🔬</span>
          <span className="text-2xl">🩺</span>
        </div>
      </div>
    </div>
  );
}