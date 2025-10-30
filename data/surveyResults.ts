import { SurveyResult } from '@/types/survey';

export const surveyResults: Record<string, SurveyResult> = {
  'sensitive-explorer': {
    type: 'sensitive-explorer',
    title: '감성형 탐색가',
    description: '내면의 깊이와 창의성을 중요시하며, 혼자만의 시간을 통해 에너지를 얻습니다. 감정 교류를 중요하게 생각하고, 새로운 것을 창조하는 활동을 좋아합니다.',
    traits: [
      '혼자만의 시간을 소중히 여김',
      '감정 교류를 중요하게 생각함',
      '창의적인 활동을 선호함',
      '깊이 있는 관계를 추구함'
    ],
    hobbies: [
      { name: '도예', description: '손으로 직접 만들며 내면의 감성을 표현', icon: '🏺' },
      { name: '사진', description: '세상을 나만의 시선으로 담아내기', icon: '📷' },
      { name: '그림 그리기', description: '캔버스 위에 감정을 표현', icon: '🎨' },
      { name: '글쓰기', description: '생각과 감정을 문장으로 풀어내기', icon: '✍️' },
      { name: '플라워 클래스', description: '꽃을 통해 아름다움을 창조', icon: '💐' },
      { name: '캘리그라피', description: '글씨로 감성을 표현하기', icon: '🖋️' }
    ]
  },

  'active-leader': {
    type: 'active-leader',
    title: '활동형 리더',
    description: '에너지가 넘치고 사람들과 함께하는 것을 좋아합니다. 적극적으로 활동하며 주도적인 역할을 즐깁니다. 목표를 향해 달려가는 것에서 만족감을 느낍니다.',
    traits: [
      '활동적이고 에너지가 넘침',
      '리더십이 있고 주도적임',
      '사람들과 어울리는 것을 좋아함',
      '도전과 목표 달성을 즐김'
    ],
    hobbies: [
      { name: '러닝 크루', description: '함께 달리며 목표를 달성', icon: '🏃' },
      { name: '클라이밍', description: '도전과 성취감을 동시에', icon: '🧗' },
      { name: '댄스', description: '움직임으로 에너지를 표출', icon: '💃' },
      { name: '쿠킹 클래스', description: '요리를 배우고 함께 나누기', icon: '👨‍🍳' },
      { name: '여행 모임', description: '새로운 곳을 탐험하며 추억 만들기', icon: '✈️' },
      { name: '축구/농구', description: '팀 스포츠로 리더십 발휘', icon: '⚽' }
    ]
  },

  'logical-analyst': {
    type: 'logical-analyst',
    title: '논리형 분석가',
    description: '분석적이고 체계적인 사고를 즐깁니다. 복잡한 문제를 해결하고 새로운 지식을 탐구하는 것에서 즐거움을 느낍니다. 혼자서 깊이 있게 몰입하는 활동을 선호합니다.',
    traits: [
      '논리적이고 분석적임',
      '탐구심과 학습 욕구가 강함',
      '체계적인 접근을 선호함',
      '깊이 있는 몰입을 즐김'
    ],
    hobbies: [
      { name: '프로그래밍', description: '논리로 문제를 해결하는 즐거움', icon: '💻' },
      { name: '보드게임', description: '전략과 논리를 겨루는 재미', icon: '🎲' },
      { name: '천문 관찰', description: '우주의 신비를 탐구', icon: '🔭' },
      { name: '독서 모임', description: '지식을 나누고 토론하기', icon: '📚' },
      { name: '체스/바둑', description: '전략적 사고를 키우기', icon: '♟️' },
      { name: '퍼즐', description: '논리적 문제 해결의 쾌감', icon: '🧩' }
    ]
  },

  'social-adventurer': {
    type: 'social-adventurer',
    title: '사교형 탐험가',
    description: '사람들과의 교류에서 에너지를 얻고, 새로운 경험을 즐깁니다. 즉흥적이고 자유로운 분위기를 선호하며, 감정적 유대를 중요하게 생각합니다.',
    traits: [
      '사교적이고 친화력이 좋음',
      '새로운 경험을 즐김',
      '즉흥적이고 유연함',
      '감정적 교류를 중요하게 여김'
    ],
    hobbies: [
      { name: '밴드/음악', description: '사람들과 함께 음악을 만들기', icon: '🎸' },
      { name: '여행', description: '새로운 곳에서 새로운 사람들 만나기', icon: '🌍' },
      { name: '카페 투어', description: '다양한 카페에서 사람들과 수다', icon: '☕' },
      { name: '즉흥 토크', description: '자유로운 주제로 이야기 나누기', icon: '🎤' },
      { name: '공연 관람', description: '예술을 함께 감상하고 공유', icon: '🎭' },
      { name: '파티/모임', description: '사람들과 즐거운 시간 보내기', icon: '🎉' }
    ]
  },

  'balanced-harmonizer': {
    type: 'balanced-harmonizer',
    title: '균형형 조화자',
    description: '상황에 따라 유연하게 대처하며, 내향과 외향의 균형을 잘 맞춥니다. 다양한 활동을 즐기고, 사람들과의 조화를 중요하게 생각합니다.',
    traits: [
      '상황에 따라 유연하게 대처함',
      '다양한 활동에 관심이 많음',
      '균형 잡힌 시각을 가짐',
      '조화와 평화를 추구함'
    ],
    hobbies: [
      { name: '요가/명상', description: '몸과 마음의 균형 찾기', icon: '🧘' },
      { name: '카페 클래스', description: '커피를 배우며 여유 즐기기', icon: '☕' },
      { name: '소규모 스터디', description: '편안한 분위기에서 배우기', icon: '📖' },
      { name: '산책 모임', description: '자연 속에서 사람들과 교류', icon: '🚶' },
      { name: '원예', description: '식물을 키우며 힐링하기', icon: '🌱' },
      { name: '베이킹', description: '정성스럽게 만들고 나누기', icon: '🍰' }
    ]
  }
};
