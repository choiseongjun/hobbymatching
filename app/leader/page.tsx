'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LeaderPage() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    hobby: '',
    experience: '',
    location: '',
    motivation: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 실제로는 백엔드 API로 전송
    console.log('리더 신청:', formData);
    setSubmitted(true);

    // 임시로 localStorage에 저장
    const leaders = JSON.parse(localStorage.getItem('leaders') || '[]');
    leaders.push({ ...formData, id: Date.now(), date: new Date().toISOString() });
    localStorage.setItem('leaders', JSON.stringify(leaders));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              신청 완료!
            </h2>
            <p className="text-gray-600 mb-6">
              소중한 신청 감사합니다!<br />
              검토 후 빠른 시일 내에 연락드리겠습니다.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              메인으로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            내 취미로 모임 만들기
          </h1>
          <p className="text-lg text-gray-600">
            좋아하는 걸 함께할 사람들을 모아보세요!
          </p>
        </div>

        {/* 혜택 카드 */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            모임 만들면 이런 점이 좋아요
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-purple-50 rounded-xl text-center">
              <div className="text-3xl mb-2">🤝</div>
              <h3 className="font-semibold text-gray-800 mb-1">
                새로운 친구들
              </h3>
              <p className="text-sm text-gray-600">
                같은 취미를 가진 사람들과 만나요
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl text-center">
              <div className="text-3xl mb-2">💪</div>
              <h3 className="font-semibold text-gray-800 mb-1">
                함께 성장
              </h3>
              <p className="text-sm text-gray-600">
                혼자보다 같이하면 더 재밌어요
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-xl text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-semibold text-gray-800 mb-1">
                플랫폼 지원
              </h3>
              <p className="text-sm text-gray-600">
                홍보, 멤버 모집을 도와드려요
              </p>
            </div>
          </div>

          {/* 신청 조건 */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              이런 분이면 충분해요!
            </h3>
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-gray-700">
                  취미를 <strong>좋아하고 열정</strong>이 있는 분
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-gray-700">
                  같은 관심사를 가진 <strong>사람들과 함께</strong> 하고 싶은 분
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-gray-700">
                  <strong>초보도 환영!</strong> 함께 배우고 성장하면 됩니다
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-gray-700">
                  <strong>부담 없이</strong> 편하게 모임을 운영하고 싶은 분
                </p>
              </div>
            </div>
          </div>

          {/* 신청 폼 */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                이름 <span className="text-red-500">*</span>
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
                연락처 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="contact"
                required
                value={formData.contact}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                placeholder="이메일 또는 전화번호"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                운영하고 싶은 취미/활동 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="hobby"
                required
                value={formData.hobby}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                placeholder="예: 러닝, 보드게임, 사진, 요리 등"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                활동 지역 <span className="text-red-500">*</span>
              </label>
              <select
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택해주세요</option>
                <option value="서울">서울</option>
                <option value="경기">경기</option>
                <option value="인천">인천</option>
                <option value="부산">부산</option>
                <option value="대구">대구</option>
                <option value="대전">대전</option>
                <option value="광주">광주</option>
                <option value="울산">울산</option>
                <option value="세종">세종</option>
                <option value="기타">기타</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                이 취미를 얼마나 좋아하시나요? <span className="text-red-500">*</span>
              </label>
              <textarea
                name="experience"
                required
                value={formData.experience}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none resize-none"
                placeholder="초보여도 괜찮아요! 이 취미를 얼마나 좋아하는지, 어떤 점이 재밌는지 자유롭게 작성해주세요."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                어떤 모임을 만들고 싶으신가요? <span className="text-red-500">*</span>
              </label>
              <textarea
                name="motivation"
                required
                value={formData.motivation}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none resize-none"
                placeholder="예: 주말에 같이 러닝하고 맥주 한잔! / 보드게임 카페에서 편하게 놀기 / 사진 찍으러 예쁜 곳 투어"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-lg font-bold rounded-xl hover:shadow-2xl transition-all"
            >
              모임 만들기 신청
            </button>
          </form>
        </div>

        {/* 하단 링크 */}
        <div className="text-center">
          <Link href="/" className="text-gray-600 hover:text-gray-800 underline">
            메인으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
