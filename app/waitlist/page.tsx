'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PersonalityType } from '@/types/survey';
import { surveyResults } from '@/data/surveyResults';

export default function WaitlistPage() {
  const router = useRouter();
  const [personalityType, setPersonalityType] = useState<PersonalityType | null>(null);
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // 설문 결과에서 성향 가져오기
    const answersStr = localStorage.getItem('surveyAnswers');
    if (answersStr) {
      const { analyzeSurvey } = require('@/utils/analyzeSurvey');
      const answers = JSON.parse(answersStr);
      const type = analyzeSurvey(answers);
      setPersonalityType(type);
    }
  }, []);

  const result = personalityType ? surveyResults[personalityType] : null;

  const toggleHobby = (hobbyName: string) => {
    if (selectedHobbies.includes(hobbyName)) {
      setSelectedHobbies(selectedHobbies.filter(h => h !== hobbyName));
    } else {
      setSelectedHobbies([...selectedHobbies, hobbyName]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 실제로는 백엔드 API로 전송
    const waitlistData = {
      personalityType,
      hobbies: selectedHobbies,
      contact,
      date: new Date().toISOString(),
    };

    // localStorage에 임시 저장
    const waitlists = JSON.parse(localStorage.getItem('waitlists') || '[]');
    waitlists.push(waitlistData);
    localStorage.setItem('waitlists', JSON.stringify(waitlists));

    console.log('대기 리스트 등록:', waitlistData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              알림 신청 완료!
            </h2>
            <p className="text-gray-600 mb-6">
              선택하신 취미 모임이 생기면<br />
              연락처로 바로 알려드릴게요!
            </p>
            <div className="bg-purple-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-700">
                <strong>💡 Tip:</strong> 직접 모임을 만들면 더 빨리 시작할 수 있어요!
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/leader"
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                내가 모임 만들기
              </Link>
              <Link
                href="/"
                className="px-8 py-3 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                메인으로 돌아가기
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎯</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            모임 알림 받기
          </h1>
          <p className="text-lg text-gray-600">
            관심 있는 취미를 선택하면, 모임이 생길 때 바로 알려드려요!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 추천 취미 */}
          {result && (
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  당신의 성향: {result.title}
                </h2>
                <p className="text-gray-600">
                  아래는 당신에게 추천하는 취미들이에요. 관심 있는 걸 선택해주세요!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {result.hobbies.map((hobby) => (
                  <button
                    key={hobby.name}
                    type="button"
                    onClick={() => toggleHobby(hobby.name)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      selectedHobbies.includes(hobby.name)
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{hobby.icon}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 mb-1">
                          {hobby.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {hobby.description}
                        </p>
                      </div>
                      {selectedHobbies.includes(hobby.name) && (
                        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0">
                          ✓
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  다른 취미도 관심 있으신가요?
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  추가로 관심 있는 취미를 선택해주세요 (복수 선택 가능)
                </p>
                <div className="flex flex-wrap gap-2">
                  {['러닝', '등산', '보드게임', '요리', '사진', '음악', '독서', '요가', '클라이밍', '자전거', '영화', '전시관람'].map((hobby) => (
                    <button
                      key={hobby}
                      type="button"
                      onClick={() => toggleHobby(hobby)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedHobbies.includes(hobby)
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {hobby}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 연락처 입력 */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              알림 받을 연락처
            </h2>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              placeholder="카카오톡 ID, 이메일 또는 전화번호"
            />
            <p className="text-sm text-gray-500 mt-2">
              모임이 생기면 위 연락처로 알려드려요
            </p>
          </div>

          {/* 제출 버튼 */}
          <button
            type="submit"
            disabled={selectedHobbies.length === 0}
            className={`w-full py-4 rounded-xl text-lg font-bold transition-all ${
              selectedHobbies.length === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-2xl'
            }`}
          >
            {selectedHobbies.length === 0
              ? '취미를 선택해주세요'
              : `${selectedHobbies.length}개 취미 알림 신청하기`}
          </button>
        </form>

        {/* 하단 링크 */}
        <div className="text-center mt-6">
          <Link href="/result" className="text-gray-600 hover:text-gray-800 underline">
            결과 페이지로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
