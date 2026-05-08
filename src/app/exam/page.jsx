'use client';
import { useState } from 'react';

export default function ExamPage() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // 20 سؤال اختيار من متعدد
  const questions = [
    {
      id: 1,
      text: 'ما هي الوحدة الأساسية لبناء الكائنات الحية؟',
      options: ['النسيج', 'العضو', 'الخلية', 'الجهاز'],
      correct: 2,
    },
    {
      id: 2,
      text: 'أي من التالية تعتبر كائناً وحيد الخلية؟',
      options: ['الإنسان', 'البكتيريا', 'الشجرة', 'الكلب'],
      correct: 1,
    },
    {
      id: 3,
      text: 'ما الذي لا يمكن رؤيته بالعين المجردة ويتطلب مجهراً؟',
      options: ['بيضة الدجاج', 'خلية البكتيريا', 'ورقة الشجر', 'بذرة الفول'],
      correct: 1,
    },
    {
      id: 4,
      text: 'أي من هذه الخلايا لا يحتوي على نواة؟',
      options: ['خلية عصبية', 'خلية دم حمراء', 'خلية دم بيضاء', 'خلية جلد'],
      correct: 1,
    },
    {
      id: 5,
      text: 'ما الوظيفة الرئيسية لغشاء الخلية؟',
      options: ['تخزين الغذاء', 'تنظيم مرور المواد', 'إنتاج الطاقة', 'تصنيع البروتينات'],
      correct: 1,
    },
    {
      id: 6,
      text: 'أي من الكائنات التالية عديدة الخلايا؟',
      options: ['الأميبا', 'البكتيريا', 'الإنسان', 'الباراميسيوم'],
      correct: 2,
    },
    {
      id: 7,
      text: 'ما هو أكبر خلية من حيث الحجم (يمكن رؤيتها بالعين المجردة)؟',
      options: ['خلية دم حمراء', 'خلية بكتيريا', 'بيضة الطائر', 'خلية عصبية'],
      correct: 2,
    },
    {
      id: 8,
      text: 'تختلف الخلية النباتية عن الحيوانية في وجود:',
      options: ['النواة', 'السيتوبلازم', 'الجدار الخلوي', 'غشاء الخلية'],
      correct: 2,
    },
    {
      id: 9,
      text: 'أي الخلايا التالية تعمل على الدفاع عن الجسم ضد الأمراض؟',
      options: ['خلايا دم حمراء', 'خلايا دم بيضاء', 'خلايا عصبية', 'خلايا عضلية'],
      correct: 1,
    },
    {
      id: 10,
      text: 'ما هو العلم الذي يدرس الخلايا؟',
      options: ['علم التشريح', 'علم الوراثة', 'علم الخلايا', 'علم الأنسجة'],
      correct: 2,
    },
    {
      id: 11,
      text: 'جسم الإنسان يتكون من أنظمة وأعضاء، والأعضاء تتكون من:',
      options: ['خلايا فقط', 'أنسجة فقط', 'خلايا وأنسجة', 'أجهزة فقط'],
      correct: 2,
    },
    {
      id: 12,
      text: 'أي من هذه العبارات صحيحة عن الخلايا؟',
      options: ['كل الخلايا متشابهة في الشكل والوظيفة', 'لا تحتوي أي خلية على نواة', 'الخلايا تختلف في الشكل والحجم والوظيفة', 'جميع الخلايا كبيرة الحجم'],
      correct: 2,
    },
    {
      id: 13,
      text: 'ما هي أصغر الخلايا حجماً عادةً؟',
      options: ['خلايا البكتيريا', 'خلايا النبات', 'خلايا الحيوان', 'خلايا الإنسان'],
      correct: 0,
    },
    {
      id: 14,
      text: 'أي من التالية تعتبر وظيفة حيوية تؤديها الخلايا؟',
      options: ['النمو', 'التكاثر', 'جميع ما سبق', 'لا شيء مما سبق'],
      correct: 2,
    },
    {
      id: 15,
      text: 'تختلف أشكال الخلايا في جسم الإنسان حسب:',
      options: ['الوظيفة', 'اللون', 'الوزن', 'الموقع فقط'],
      correct: 0,
    },
    {
      id: 16,
      text: 'ما هو الدور الذي يلعبه غشاء الخلية في الحفاظ على التوازن؟',
      options: ['يسمح بدخول جميع المواد', 'يمنع خروج أي مواد', 'يسمح بمرور مواد معينة ويمنع أخرى', 'لا يؤثر على التوازن'],
      correct: 2,
    },
    {
      id: 17,
      text: 'أي من هذه الأمثلة يمثل كائناً وحيد الخلية؟',
      options: ['الإنسان', 'القط', 'البكتيريا', 'النخلة'],
      correct: 2,
    },
    {
      id: 18,
      text: 'الفرق الرئيسي بين الخلية النباتية والحيوانية هو أن النباتية تحتوي على:',
      options: ['بلاستيدات خضراء وجدار خلوي', 'نواة وغشاء خلوي', 'سيتوبلازم وميتوكوندريا', 'ريبوسومات وفجوات'],
      correct: 0,
    },
    {
      id: 19,
      text: 'كم عدد الخلايا التي يتكون منها جسم الإنسان التقريبي؟',
      options: ['ملايين', 'بلايين', 'آلاف', 'مئات'],
      correct: 1,
    },
    {
      id: 20,
      text: 'أي من الخلايا التالية مسؤولة عن نقل الأكسجين في الدم؟',
      options: ['خلايا الدم البيضاء', 'الصفائح الدموية', 'خلايا الدم الحمراء', 'خلايا البلازما'],
      correct: 2,
    },
  ];

  const handleMcqChange = (id, selectedIndex) => {
    setAnswers({ ...answers, [id]: selectedIndex });
  };

  const calculateScore = () => {
    let total = 0;
    questions.forEach(q => {
      if (answers[q.id] !== undefined && answers[q.id] === q.correct) {
        total += 1;
      }
    });
    setScore(total);
    setSubmitted(true);
  };

  const resetExam = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const totalQuestions = questions.length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">📝 اختبار تفاعلي: الخلايا وجسم الإنسان</h1>
        <p className="text-gray-500 mt-2">أجب على 20 سؤالاً لاختبار فهمك</p>
      </div>

      <div className="space-y-5">
        {questions.map((q) => (
          <div key={q.id} className="bg-white rounded-xl shadow-md p-5 border-r-4 border-blue-400 transition">
            <div className="flex justify-between items-start mb-3">
              <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">سؤال {q.id}</span>
              <span className="text-xs text-gray-400">اختر من متعدد</span>
            </div>
            <p className="text-lg font-medium text-gray-800 mb-4">{q.text}</p>
            
            <div className="space-y-2">
              {q.options.map((opt, idx) => (
                <label key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                  <input
                    type="radio"
                    name={`q${q.id}`}
                    value={idx}
                    checked={answers[q.id] === idx}
                    onChange={() => handleMcqChange(q.id, idx)}
                    disabled={submitted}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">{opt}</span>
                </label>
              ))}
            </div>
            
            {submitted && (
              <div className="mt-3 text-sm p-2 rounded-lg">
                {answers[q.id] === q.correct ? (
                  <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full">✅ إجابة صحيحة</span>
                ) : (
                  <span className="text-red-600 bg-red-50 px-3 py-1 rounded-full">
                    ❌ خطأ - الإجابة الصحيحة: {q.options[q.correct]}
                  </span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted ? (
        <div className="mt-8 text-center">
          <button 
            onClick={calculateScore} 
            className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg text-lg font-medium"
          >
            تصحيح الاختبار
          </button>
          <p className="text-sm text-gray-400 mt-3">عدد الأسئلة المجاب عليها: {Object.keys(answers).length} / {totalQuestions}</p>
        </div>
      ) : (
        <div className="mt-8 text-center p-6 bg-linear-to-r from-blue-50 to-indigo-50 rounded-2xl shadow">
          <p className="text-2xl font-bold text-blue-800">
            نتيجتك: {score} / {totalQuestions}
          </p>
          <p className="text-gray-600 mt-2">
            {score >= 16 ? '🎉 ممتاز! أتقنت الدرس بشكل رائع' : 
             score >= 12 ? '👍 جيد، لكن راجع بعض النقاط' : 
             '📚 راجع الدرس مرة أخرى وحاول مجدداً'}
          </p>
          <button 
            onClick={resetExam} 
            className="mt-4 px-6 py-2 bg-white text-blue-600 rounded-lg border border-blue-300 hover:bg-blue-50 transition font-medium"
          >
            إعادة الاختبار من البداية
          </button>
        </div>
      )}
    </div>
  );
}