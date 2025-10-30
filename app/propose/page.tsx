'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProposePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    frequency: '',
    time: '',
    targetSize: '',
    name: '',
    contact: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const proposalData = {
      ...formData,
      id: Date.now(),
      date: new Date().toISOString(),
      participants: [{ name: formData.name, contact: formData.contact }],
      status: 'recruiting',
    };

    // localStorage에 저장
    const proposals = JSON.parse(localStorage.getItem('proposals') || '[]');
    proposals.push(proposalData);
    localStorage.setItem('proposals', JSON.stringify(proposals));

    console.log('모임 제안:', proposalData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-lg w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              모임 제안 완료!
            </h2>
            <p className="text-gray-600 mb-6">
              제안하신 모임이 등록되었어요!<br />
              다른 사람들이 관심을 보이면 알려드릴게요.
            </p>
            <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-700 mb-2">
                <strong>💡 다음 단계</strong>
              </p>
              <ul className="text-sm text-gray-600 text-left space-y-1">
                <li>✓ 다른 사람들이 제안 목록에서 확인</li>
                <li>✓ 관심 있는 사람 3~5명 모이면 알림</li>
                <li>✓ 카카오톡 오픈채팅방으로 연결</li>
                <li>✓ 함께 모임 시작!</li>
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/proposals"
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                다른 제안들 보기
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
          <div className="text-5xl mb-4">💡</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            모임 제안하기
          </h1>
          <p className="text-lg text-gray-600">
            이런 모임 있으면 좋겠다! 싶은 걸 제안해보세요
          </p>
        </div>

        {/* 예시 카드 */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-2xl p-6 mb-8">
          <h3 className="font-bold text-gray-800 mb-3">💬 제안 예시</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>• "주말 아침 한강에서 같이 러닝하실 분!"</p>
            <p>• "홍대에서 보드게임 카페 정기 모임"</p>
            <p>• "사진 찍으러 서울 핫플 투어"</p>
            <p>• "평일 저녁 요가 같이 하실 분 (강남)"</p>
          </div>
        </div>

        {/* 제안 폼 */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              모임 제목 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              placeholder="예: 주말 아침 한강 러닝 크루"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                카테고리 <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택하세요</option>
                <option value="운동">🏃 운동</option>
                <option value="문화/예술">🎨 문화/예술</option>
                <option value="음식">🍽️ 음식</option>
                <option value="게임">🎮 게임</option>
                <option value="여행">✈️ 여행</option>
                <option value="스터디">📚 스터디</option>
                <option value="음악">🎵 음악</option>
                <option value="기타">💫 기타</option>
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
                <option value="">선택하세요</option>
                <option value="서울 전체">서울 전체</option>
                <option value="강남/서초">강남/서초</option>
                <option value="홍대/신촌">홍대/신촌</option>
                <option value="건대/성수">건대/성수</option>
                <option value="강북">강북</option>
                <option value="경기">경기</option>
                <option value="인천">인천</option>
                <option value="부산">부산</option>
                <option value="온라인">온라인</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              모임 설명 <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              required
              value={formData.description}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none resize-none"
              placeholder="어떤 모임인지, 어떤 사람들과 함께하고 싶은지 자유롭게 작성해주세요!"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                빈도 <span className="text-red-500">*</span>
              </label>
              <select
                name="frequency"
                required
                value={formData.frequency}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택</option>
                <option value="주 1회">주 1회</option>
                <option value="주 2-3회">주 2-3회</option>
                <option value="격주">격주</option>
                <option value="월 1회">월 1회</option>
                <option value="비정기">비정기</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                시간대 <span className="text-red-500">*</span>
              </label>
              <select
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택</option>
                <option value="평일 아침">평일 아침</option>
                <option value="평일 저녁">평일 저녁</option>
                <option value="주말 오전">주말 오전</option>
                <option value="주말 오후">주말 오후</option>
                <option value="주말 저녁">주말 저녁</option>
                <option value="협의">협의</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                희망 인원 <span className="text-red-500">*</span>
              </label>
              <select
                name="targetSize"
                required
                value={formData.targetSize}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
              >
                <option value="">선택</option>
                <option value="3-5명">3-5명</option>
                <option value="5-10명">5-10명</option>
                <option value="10명 이상">10명 이상</option>
              </select>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              제안자 정보
            </h3>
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
                  연락처 <span className="text-red-500">*</span>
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
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-lg font-bold rounded-xl hover:shadow-2xl transition-all"
          >
            모임 제안하기
          </button>
        </form>

        {/* 하단 링크 */}
        <div className="text-center mt-6 space-y-2">
          <Link href="/proposals" className="block text-purple-600 hover:text-purple-800 font-medium">
            다른 사람들의 제안 보기 →
          </Link>
          <Link href="/" className="block text-gray-600 hover:text-gray-800 underline">
            메인으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
