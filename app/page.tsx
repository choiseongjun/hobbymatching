import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center px-4">
      <main className="max-w-4xl w-full text-center">
        {/* 메인 타이틀 */}
        <div className="mb-12">
          <div className="text-6xl mb-6">🎯</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            취미 매칭
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            나에게 딱 맞는 취미를 찾아보세요
          </p>
        </div>

        {/* 설명 카드 */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            어떤 테스트인가요?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-purple-50 rounded-xl">
              <div className="text-3xl mb-2">🧩</div>
              <h3 className="font-semibold text-gray-800 mb-2">
                5가지 영역 분석
              </h3>
              <p className="text-sm text-gray-600">
                에너지 유형, 대화 스타일, 활동 패턴, 창의성, 사회적 성향
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <div className="text-3xl mb-2">⏱️</div>
              <h3 className="font-semibold text-gray-800 mb-2">
                약 2분 소요
              </h3>
              <p className="text-sm text-gray-600">
                총 10문항의 간단한 질문
              </p>
            </div>
            <div className="p-4 bg-pink-50 rounded-xl">
              <div className="text-3xl mb-2">🎨</div>
              <h3 className="font-semibold text-gray-800 mb-2">
                맞춤 취미 추천
              </h3>
              <p className="text-sm text-gray-600">
                당신의 성향에 딱 맞는 취미 활동 제안
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-xl">
              <div className="text-3xl mb-2">🤝</div>
              <h3 className="font-semibold text-gray-800 mb-2">
                모임 연결
              </h3>
              <p className="text-sm text-gray-600">
                같은 성향의 사람들과 함께하는 모임
              </p>
            </div>
          </div>

          {/* 성향 유형 미리보기 */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              5가지 성향 유형
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                🌿 감성형 탐색가
              </span>
              <span className="px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                🔥 활동형 리더
              </span>
              <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                💎 논리형 분석가
              </span>
              <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                🌈 사교형 탐험가
              </span>
              <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                🧩 균형형 조화자
              </span>
            </div>
          </div>
        </div>

        {/* 버튼 그룹 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/survey"
            className="inline-block px-12 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-lg font-bold rounded-full hover:shadow-2xl transition-all transform hover:scale-105"
          >
            테스트 시작하기
          </Link>
          <Link
            href="/proposals"
            className="inline-block px-12 py-4 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-lg font-bold rounded-full hover:shadow-2xl transition-all transform hover:scale-105"
          >
            💡 모임 제안 보기
          </Link>
        </div>

        {/* 추가 액션 */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
          <Link
            href="/propose"
            className="text-purple-600 hover:text-purple-800 font-medium underline"
          >
            직접 모임 제안하기 →
          </Link>
          <Link
            href="/leader"
            className="text-gray-600 hover:text-gray-800 font-medium underline"
          >
            정식 모임 만들기 →
          </Link>
        </div>

        {/* 리더 모집 CTA */}
        <div className="mt-12 text-center p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border-2 border-yellow-200">
          <p className="text-gray-700 mb-2">
            <strong>🔥 누구나 모임을 만들 수 있어요!</strong>
          </p>
          <p className="text-sm text-gray-600">
            전문가가 아니어도 괜찮아요. 좋아하는 걸 함께할 사람들을 모아보세요
          </p>
        </div>
      </main>
    </div>
  );
}
