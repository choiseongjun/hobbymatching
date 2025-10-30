'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { UserAnswer } from '@/types/survey';
import { analyzeSurvey } from '@/utils/analyzeSurvey';
import { surveyResults } from '@/data/surveyResults';

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<typeof surveyResults[string] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // localStorage에서 답변 가져오기
    const answersStr = localStorage.getItem('surveyAnswers');

    if (!answersStr) {
      router.push('/');
      return;
    }

    const answers: UserAnswer[] = JSON.parse(answersStr);
    const personalityType = analyzeSurvey(answers);
    const surveyResult = surveyResults[personalityType];

    setResult(surveyResult);
    setIsLoading(false);
  }, [router]);

  const handleRetry = () => {
    localStorage.removeItem('surveyAnswers');
    router.push('/survey');
  };

  const handleShare = () => {
    if (result) {
      const text = `나의 취미 성향은 "${result.title}"!\n${result.description}`;

      if (navigator.share) {
        navigator.share({
          title: '취미 성향 테스트 결과',
          text: text,
          url: window.location.href,
        });
      } else {
        // 공유 API가 없으면 복사
        navigator.clipboard.writeText(text);
        alert('결과가 클립보드에 복사되었습니다!');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent mx-auto mb-4" />
          <p className="text-gray-600">결과를 분석하는 중...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            당신의 취미 성향은?
          </h1>
        </div>

        {/* 결과 카드 */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-6">
          {/* 타이틀 섹션 */}
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-8 text-white text-center">
            <div className="text-6xl mb-4">
              {result.type === 'sensitive-explorer' && '🌿'}
              {result.type === 'active-leader' && '🔥'}
              {result.type === 'logical-analyst' && '💎'}
              {result.type === 'social-adventurer' && '🌈'}
              {result.type === 'balanced-harmonizer' && '🧩'}
            </div>
            <h2 className="text-3xl font-bold mb-3">{result.title}</h2>
            <p className="text-lg opacity-90">{result.description}</p>
          </div>

          {/* 특징 섹션 */}
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              당신의 특징
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {result.traits.map((trait, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl"
                >
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span className="text-gray-700">{trait}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 추천 취미 섹션 */}
          <div className="p-8 bg-gray-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              추천 취미
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.hobbies.map((hobby, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="text-4xl mb-3">{hobby.icon}</div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2">
                    {hobby.name}
                  </h4>
                  <p className="text-sm text-gray-600">{hobby.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 다음 액션 카드 */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            이제 뭘 할까요?
          </h3>
          <p className="text-gray-600 text-center mb-6">
            비슷한 성향의 사람들과 연결되어 보세요!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* 1:1 매칭 */}
            <Link
              href="/matching"
              className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border-2 border-purple-200 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="text-4xl mb-3 text-center group-hover:scale-110 transition-transform">💬</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2 text-center">
                친구 매칭
              </h4>
              <p className="text-sm text-gray-600 text-center">
                비슷한 성향의 사람과<br />1:1 또는 소규모로 만나기
              </p>
            </Link>

            {/* 모임 제안 */}
            <Link
              href="/propose"
              className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-200 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="text-4xl mb-3 text-center group-hover:scale-110 transition-transform">💡</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2 text-center">
                모임 제안
              </h4>
              <p className="text-sm text-gray-600 text-center">
                원하는 모임을 직접<br />제안하고 사람 모으기
              </p>
            </Link>

            {/* 취미 대기 리스트 */}
            <Link
              href="/waitlist"
              className="p-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl border-2 border-green-200 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="text-4xl mb-3 text-center group-hover:scale-110 transition-transform">🎯</div>
              <h4 className="text-lg font-bold text-gray-800 mb-2 text-center">
                모임 알림 받기
              </h4>
              <p className="text-sm text-gray-600 text-center">
                관심 취미 모임 생기면<br />바로 알림 받기
              </p>
            </Link>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-500 text-center">
              아직 모임이 많지 않아요. 위 방법으로 먼저 친구를 만나보세요!
            </p>
          </div>
        </div>

        {/* 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleShare}
            className="flex-1 px-6 py-4 bg-white text-gray-700 rounded-xl font-medium hover:shadow-lg transition-all border-2 border-gray-200"
          >
            결과 공유하기
          </button>
          <button
            onClick={handleRetry}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
          >
            다시 테스트하기
          </button>
        </div>
      </div>
    </div>
  );
}
