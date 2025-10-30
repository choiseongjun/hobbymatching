'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { PersonalityType } from '@/types/survey';
import { surveyResults } from '@/data/surveyResults';

export default function MatchingPage() {
  const router = useRouter();
  const [personalityType, setPersonalityType] = useState<PersonalityType | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    age: '',
    gender: '',
    location: '',
    hobbies: [] as string[],
    introduction: '',
    preferredSize: '1:1', // 1:1, 3-4명
  });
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

  const toggleHobby = (hobby: string) => {
    if (formData.hobbies.includes(hobby)) {
      setFormData({
        ...formData,
        hobbies: formData.hobbies.filter(h => h !== hobby),
      });
    } else {
      setFormData({
        ...formData,
        hobbies: [...formData.hobbies, hobby],
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const matchingData = {
      ...formData,
      personalityType,
      date: new Date().toISOString(),
      id: Date.now(),
    };

    // localStorage에 임시 저장
    const matchings = JSON.parse(localStorage.getItem('matchings') || '[]');
    matchings.push(matchingData);
    localStorage.setItem('matchings', JSON.stringify(matchings));

    console.log('매칭 신청:', matchingData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">💬</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              매칭 신청 완료!
            </h2>
            <p className="text-gray-600 mb-6">
              비슷한 성향의 사람들을 찾아서<br />
              연락처로 카카오톡 오픈채팅방 링크를 보내드릴게요!
            </p>
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-700 mb-2">
                <strong>📱 매칭 과정</strong>
              </p>
              <ol className="text-sm text-gray-600 text-left space-y-1">
                <li>1. 비슷한 성향의 사람 2~3명 찾기</li>
                <li>2. 오픈채팅방 생성</li>
                <li>3. 연락처로 링크 전송 (1~3일 소요)</li>
                <li>4. 채팅방에서 자유롭게 소통!</li>
              </ol>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/waitlist"
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                모임 알림도 신청하기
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
          <div className="text-5xl mb-4">💬</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            친구 매칭 신청
          </h1>
          <p className="text-lg text-gray-600">
            비슷한 성향의 사람들과 소규모로 만나보세요!
          </p>
        </div>

        {/* 성향 표시 */}
        {result && (
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-3xl p-6 mb-8 text-center">
            <p className="text-sm opacity-90 mb-2">당신의 성향</p>
            <h2 className="text-2xl font-bold mb-2">
              {result.type === 'sensitive-explorer' && '🌿'}
              {result.type === 'active-leader' && '🔥'}
              {result.type === 'logical-analyst' && '💎'}
              {result.type === 'social-adventurer' && '🌈'}
              {result.type === 'balanced-harmonizer' && '🧩'}
              {' '}{result.title}
            </h2>
            <p className="text-sm opacity-90">
              같은 성향의 사람들과 연결해드려요
            </p>
          </div>
        )}

        {/* 신청 폼 */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                이름 (닉네임) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                placeholder="홍길동"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                연락처 (카카오톡 ID) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="contact"
                required
                value={formData.contact}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                placeholder="카카오톡 ID"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                나이대 <span className="text-red-500">*</span>
              </label>
              <select
                name="age"
                required
                value={formData.age}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택</option>
                <option value="10대">10대</option>
                <option value="20대 초반">20대 초반</option>
                <option value="20대 후반">20대 후반</option>
                <option value="30대 초반">30대 초반</option>
                <option value="30대 후반">30대 후반</option>
                <option value="40대">40대</option>
                <option value="50대 이상">50대 이상</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                성별 <span className="text-red-500">*</span>
              </label>
              <select
                name="gender"
                required
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택</option>
                <option value="남성">남성</option>
                <option value="여성">여성</option>
                <option value="기타">기타</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                지역 <span className="text-red-500">*</span>
              </label>
              <select
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택</option>
                <option value="서울">서울</option>
                <option value="경기">경기</option>
                <option value="인천">인천</option>
                <option value="부산">부산</option>
                <option value="기타">기타</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              관심 취미 <span className="text-red-500">*</span>
            </label>
            <p className="text-sm text-gray-600 mb-3">
              함께하고 싶은 취미를 선택해주세요 (복수 선택 가능)
            </p>
            <div className="flex flex-wrap gap-2">
              {result?.hobbies.map((hobby) => (
                <button
                  key={hobby.name}
                  type="button"
                  onClick={() => toggleHobby(hobby.name)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    formData.hobbies.includes(hobby.name)
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {hobby.icon} {hobby.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              희망하는 모임 크기
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="preferredSize"
                  value="1:1"
                  checked={formData.preferredSize === '1:1'}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">1:1 매칭</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="preferredSize"
                  value="3-4명"
                  checked={formData.preferredSize === '3-4명'}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">3-4명 소규모</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              자기소개 <span className="text-red-500">*</span>
            </label>
            <textarea
              name="introduction"
              required
              value={formData.introduction}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none resize-none"
              placeholder="간단하게 자기소개를 해주세요. 어떤 취미 활동을 함께하고 싶은지도 적어주세요!"
            />
          </div>

          <button
            type="submit"
            disabled={formData.hobbies.length === 0}
            className={`w-full py-4 rounded-xl text-lg font-bold transition-all ${
              formData.hobbies.length === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-2xl'
            }`}
          >
            {formData.hobbies.length === 0 ? '취미를 선택해주세요' : '매칭 신청하기'}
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
