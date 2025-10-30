'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { surveyQuestions } from '@/data/surveyQuestions';
import { UserAnswer } from '@/types/survey';

export default function SurveyPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [selectedScore, setSelectedScore] = useState<number | null>(null);

  const progress = ((currentQuestion + 1) / surveyQuestions.length) * 100;
  const question = surveyQuestions[currentQuestion];

  const handleAnswer = (score: number) => {
    setSelectedScore(score);
  };

  const handleNext = () => {
    if (selectedScore === null) return;

    const newAnswers = [
      ...answers.filter(a => a.questionId !== question.id),
      { questionId: question.id, score: selectedScore }
    ];
    setAnswers(newAnswers);

    if (currentQuestion < surveyQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedScore(null);
    } else {
      // 설문 완료 - 결과 페이지로 이동
      localStorage.setItem('surveyAnswers', JSON.stringify(newAnswers));
      router.push('/result');
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const prevAnswer = answers.find(a => a.questionId === surveyQuestions[currentQuestion - 1].id);
      setSelectedScore(prevAnswer?.score || null);
    }
  };

  const scaleLabels = [
    '전혀 아니다',
    '아니다',
    '보통이다',
    '그렇다',
    '매우 그렇다'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            취미 성향 테스트
          </h1>
          <p className="text-gray-600">
            총 {surveyQuestions.length}문항 중 {currentQuestion + 1}번째 질문
          </p>
        </div>

        {/* 진행 바 */}
        <div className="mb-8">
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 질문 카드 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="mb-8">
            <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
              {question.category === 'energy' && '에너지 유형'}
              {question.category === 'communication' && '대화·감정 스타일'}
              {question.category === 'activity' && '활동 패턴'}
              {question.category === 'creativity' && '창의성·탐구'}
              {question.category === 'social' && '사회적 성향'}
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 leading-relaxed">
              {question.question}
            </h2>
          </div>

          {/* 답변 선택 */}
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((score) => (
              <button
                key={score}
                onClick={() => handleAnswer(score)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  selectedScore === score
                    ? 'border-purple-500 bg-purple-50 shadow-md'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">
                    {scaleLabels[score - 1]}
                  </span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedScore === score
                      ? 'border-purple-500 bg-purple-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedScore === score && (
                      <div className="w-3 h-3 bg-white rounded-full" />
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 버튼 */}
        <div className="flex gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
            }`}
          >
            이전
          </button>
          <button
            onClick={handleNext}
            disabled={selectedScore === null}
            className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all ${
              selectedScore === null
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg'
            }`}
          >
            {currentQuestion === surveyQuestions.length - 1 ? '결과 보기' : '다음'}
          </button>
        </div>
      </div>
    </div>
  );
}
