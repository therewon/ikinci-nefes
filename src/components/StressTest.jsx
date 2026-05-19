import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";


const questions = [
  {
    question: "Gün ərzində özünü gərgin hiss edirsənmi?",
    answers: [
      { text: "Heç vaxt", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Tez-tez", score: 2 },
      { text: "Hər zaman", score: 3 },
    ],
  },
  {
    question: "Yuxuya getməkdə çətinlik çəkirsənmi?",
    answers: [
      { text: "Heç vaxt", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Çox vaxt", score: 2 },
      { text: "Hər gecə", score: 3 },
    ],
  },
  {
    question: "Kiçik problemlər səni əsəbiləşdirirmi?",
    answers: [
      { text: "Yox", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Çox vaxt", score: 2 },
      { text: "Daim", score: 3 },
    ],
  },
  {
    question: "Özünü yorğun hiss edirsənmi?",
    answers: [
      { text: "Heç vaxt", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Tez-tez", score: 2 },
      { text: "Hər zaman", score: 3 },
    ],
  },
  {
    question: "Fikirlərini toplamaq çətin olurmu?",
    answers: [
      { text: "Yox", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Çox vaxt", score: 2 },
      { text: "Daim", score: 3 },
    ],
  },
  {
    question: "İş və ya dərslər səni sıxırmı?",
    answers: [
      { text: "Heç", score: 0 },
      { text: "Az", score: 1 },
      { text: "Çox", score: 2 },
      { text: "Həddindən artıq", score: 3 },
    ],
  },
  {
    question: "Tez narahat olursan?",
    answers: [
      { text: "Heç vaxt", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Tez-tez", score: 2 },
      { text: "Daim", score: 3 },
    ],
  },
  {
    question: "Baş ağrısı və ya bədən ağrısı yaşayırsan?",
    answers: [
      { text: "Heç vaxt", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Çox vaxt", score: 2 },
      { text: "Hər gün", score: 3 },
    ],
  },
  {
    question: "Özünü motivasiyasız hiss edirsən?",
    answers: [
      { text: "Yox", score: 0 },
      { text: "Bəzən", score: 1 },
      { text: "Çox vaxt", score: 2 },
      { text: "Daim", score: 3 },
    ],
  },
  {
    question: "Gələcək barədə həddindən artıq düşünürsən?",
    answers: [
      { text: "Yox", score: 0 },
      { text: "Bir az", score: 1 },
      { text: "Çox", score: 2 },
      { text: "Həmişə", score: 3 },
    ],
  },
];

export default function StressTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion] = selectedAnswer;

    setAnswers(updatedAnswers);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(updatedAnswers[currentQuestion + 1] ?? null);
    } else {
      setFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestion === 0) return;

    setCurrentQuestion(currentQuestion - 1);
    setSelectedAnswer(answers[currentQuestion - 1]);
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setFinished(false);
  };

  const totalScore = answers.reduce((acc, item) => acc + item, 0);
  const maxScore = questions.length * 3;
  const percent = Math.round((totalScore / maxScore) * 100);

  const getResult = () => {
    if (percent <= 30) {
      return {
        title: "Aşağı Stress",
        color: "text-green-500",
        bg: "bg-green-500",
        desc: "Stress səviyyən aşağıdır. Psixoloji vəziyyətin stabildir.",
      };
    }

    if (percent <= 60) {
      return {
        title: "Orta Risk Səviyyəsi",
        color: "text-orange-500",
        bg: "bg-orange-500",
        desc: "Orta səviyyədə stress müşahidə olunur. Dincəlməyə daha çox vaxt ayırmaq tövsiyə olunur.",
      };
    }

    return {
      title: "Yüksək Stress",
      color: "text-red-500",
      bg: "bg-red-500",
      desc: "Stress səviyyən yüksəkdir. Psixoloq dəstəyi almaq faydalı ola bilər.",
    };
  };

  const result = getResult();

  if (finished) {
    return (
      <section className="min-h-screen bg-[#F8FAF8] text-white flex items-center justify-center px-4 py-10">
        <div className="max-w-5xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-[40px] mb-2">
              Psixi Test Nəticəniz
            </h1>

            <p className="text-gray-400 text-xl">Stress Testi</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="flex flex-col items-center">
              <div className="relative w-72 h-72">
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    background: `conic-gradient(#f59e0b ${percent}%, #e5e7eb ${percent}%)`,
                  }}
                >
                  <div className="absolute inset-6 bg-black rounded-full flex items-center justify-center">
                    <h2 className="text-6xl font-bold text-orange-400">
                      {percent}%
                    </h2>
                  </div>
                </div>
              </div>

              <div
                className={`w-56 h-12 rounded-2xl mt-8 ${result.bg}`}
              ></div>
            </div>

            <div>
              <h2 className={`text-5xl font-bold mb-4 ${result.color}`}>
                {result.title}
              </h2>

              <p className="text-2xl mb-6 text-gray-300">
                Bal: {totalScore} / {maxScore}
              </p>

              <div className="bg-white rounded-3xl p-6 text-gray-700">
                <h3 className="text-3xl font-bold mb-4">
                  Psixoloji Analiz
                </h3>

                <p className="text-lg leading-9">{result.desc}</p>
              </div>

              <div className="flex gap-4 mt-8 flex-wrap">
                <button
                  onClick={restartTest}
                  className="border-2 border-orange-500 text-orange-500 px-8 py-4 rounded-2xl font-semibold hover:bg-orange-500 hover:text-white transition"
                >
                  Testi Yenidən Et
                </button>

                <button className="bg-green-500 px-8 py-4 rounded-2xl font-semibold hover:bg-green-600 transition">
                  Psixoloqla Görüş Təyin Et
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F8FAF8] flex items-center justify-center px-4 py-12.5">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-[#364153] mb-4">
            Stress Testi
          </h1>

          <p className="text-gray-400 text-xl">
            Stress səviyyənizi ölçün və tövsiyələr alın
          </p>
        </div>

        <div className="bg-white rounded-[30px] border-2 border-orange-400 p-8">
          <div className="mb-12">
            <div className="flex justify-between mb-3 text-gray-500">
              <span>
                Sual {currentQuestion + 1} / {questions.length}
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${
                    ((currentQuestion + 1) / questions.length) * 100
                  }%`,
                }}
              ></div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-[#364153] mb-8">
            {question.question}
          </h2>

          <div className="space-y-5">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(answer.score)}
                className={`w-full border rounded-2xl p-5 flex items-center gap-4 transition-all text-left
                ${
                  selectedAnswer === answer.score
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-300 hover:border-orange-400"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full border-2
                  ${
                    selectedAnswer === answer.score
                      ? "border-orange-500 bg-orange-500"
                      : "border-gray-400"
                  }`}
                ></div>

                <span className="text-xl text-gray-600">
                  {answer.text}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-12">
            <button
              onClick={handlePrev}
              disabled={currentQuestion === 0}
              className="border border-gray-300 text-gray-400 px-6 py-4 rounded-2xl flex items-center gap-2 disabled:opacity-50"
            >
              <ChevronLeft size={20} />
              Geri
            </button>

            <p className="text-gray-500">
              {answers.filter((item) => item !== undefined).length} /{" "}
              {questions.length} cavablandı
            </p>

            <button
              onClick={handleNext}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl flex items-center gap-2 transition"
            >
              {currentQuestion === questions.length - 1
                ? "Bitir"
                : "Növbəti"}

              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}