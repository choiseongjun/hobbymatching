'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Proposal {
  id: number;
  title: string;
  category: string;
  description: string;
  location: string;
  frequency: string;
  time: string;
  targetSize: string;
  name: string;
  contact: string;
  date: string;
  participants: { name: string; contact: string }[];
  status: 'recruiting' | 'full';
}

export default function ProposalsPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);
  const [joinForm, setJoinForm] = useState({ name: '', contact: '' });
  const [showJoinModal, setShowJoinModal] = useState(false);

  useEffect(() => {
    loadProposals();
  }, []);

  const loadProposals = () => {
    const stored = localStorage.getItem('proposals');
    if (stored) {
      setProposals(JSON.parse(stored));
    }
  };

  const handleJoin = (proposal: Proposal) => {
    setSelectedProposal(proposal);
    setShowJoinModal(true);
  };

  const submitJoin = () => {
    if (!selectedProposal) return;

    const updatedProposals = proposals.map(p => {
      if (p.id === selectedProposal.id) {
        return {
          ...p,
          participants: [...p.participants, joinForm],
        };
      }
      return p;
    });

    setProposals(updatedProposals);
    localStorage.setItem('proposals', JSON.stringify(updatedProposals));

    alert(`"${selectedProposal.title}" 모임에 참여 신청이 완료되었어요!\n제안자가 확인 후 연락드릴게요.`);
    setShowJoinModal(false);
    setJoinForm({ name: '', contact: '' });
    setSelectedProposal(null);
  };

  const filteredProposals = filter === 'all'
    ? proposals
    : proposals.filter(p => p.category === filter);

  const categories = ['전체', '운동', '문화/예술', '음식', '게임', '여행', '스터디', '음악', '기타'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎯</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            제안된 모임
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            마음에 드는 모임에 참여해보세요!
          </p>
          <Link
            href="/propose"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full font-bold hover:shadow-xl transition-all"
          >
            + 새 모임 제안하기
          </Link>
        </div>

        {/* 필터 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">카테고리</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category === '전체' ? 'all' : category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  (filter === 'all' && category === '전체') || filter === category
                    ? 'bg-purple-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* 모임 목록 */}
        {filteredProposals.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">😢</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              아직 제안된 모임이 없어요
            </h3>
            <p className="text-gray-600 mb-6">
              첫 번째로 모임을 제안해보시는 건 어떨까요?
            </p>
            <Link
              href="/propose"
              className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              모임 제안하기
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProposals.map((proposal) => (
              <div
                key={proposal.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
              >
                {/* 카테고리 배지 */}
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 text-sm font-medium">
                  {proposal.category}
                </div>

                <div className="p-6">
                  {/* 제목 */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {proposal.title}
                  </h3>

                  {/* 정보 */}
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">📍</span>
                      <span>{proposal.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">⏰</span>
                      <span>{proposal.frequency} · {proposal.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">👥</span>
                      <span>{proposal.targetSize}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">👤</span>
                      <span>현재 {proposal.participants.length}명 관심</span>
                    </div>
                  </div>

                  {/* 설명 */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {proposal.description}
                  </p>

                  {/* 참여 버튼 */}
                  <button
                    onClick={() => handleJoin(proposal)}
                    className="w-full py-3 bg-purple-500 text-white rounded-xl font-medium hover:bg-purple-600 transition-all"
                  >
                    관심 있어요!
                  </button>
                </div>

                {/* 날짜 */}
                <div className="px-6 py-3 bg-gray-50 text-xs text-gray-500">
                  {new Date(proposal.date).toLocaleDateString('ko-KR')} 제안
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 하단 링크 */}
        <div className="text-center mt-8">
          <Link href="/" className="text-gray-600 hover:text-gray-800 underline">
            메인으로 돌아가기
          </Link>
        </div>
      </div>

      {/* 참여 모달 */}
      {showJoinModal && selectedProposal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              모임 참여하기
            </h3>
            <p className="text-gray-600 mb-6">
              "{selectedProposal.title}"에 관심이 있으시군요!<br />
              정보를 남겨주시면 제안자가 연락드릴게요.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  이름 (닉네임) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={joinForm.name}
                  onChange={(e) => setJoinForm({ ...joinForm, name: e.target.value })}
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
                  required
                  value={joinForm.contact}
                  onChange={(e) => setJoinForm({ ...joinForm, contact: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                  placeholder="카카오톡 ID"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowJoinModal(false);
                  setSelectedProposal(null);
                  setJoinForm({ name: '', contact: '' });
                }}
                className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-all"
              >
                취소
              </button>
              <button
                onClick={submitJoin}
                disabled={!joinForm.name || !joinForm.contact}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  !joinForm.name || !joinForm.contact
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-purple-500 text-white hover:bg-purple-600'
                }`}
              >
                참여 신청
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
