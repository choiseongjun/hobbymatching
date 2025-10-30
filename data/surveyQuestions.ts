import { SurveyQuestion } from '@/types/survey';

export const surveyQuestions: SurveyQuestion[] = [
  // 에너지 유형 (내향/외향)
  {
    id: 1,
    category: 'energy',
    question: '금요일 저녁, 친구가 갑자기 파티에 오라고 연락했다!',
    weights: { extrovert: 1, introvert: -1 }
  },
  {
    id: 2,
    category: 'energy',
    question: '주말에 혼자 집에서 넷플릭스 보는 게 최고의 힐링이다.',
    weights: { introvert: 1, extrovert: -1 }
  },

  // 활동 패턴 (정적/활동적)
  {
    id: 3,
    category: 'activity',
    question: '땀 흘리면서 운동하면 스트레스가 싹 날아간다!',
    weights: { active: 1, static: -1 }
  },
  {
    id: 4,
    category: 'activity',
    question: '조용한 카페에서 책이나 노트북과 함께하는 시간이 좋다.',
    weights: { static: 1, active: -1, introvert: 0.3 }
  },

  // 대화·감정 스타일 (감성/이성)
  {
    id: 5,
    category: 'communication',
    question: '친구가 고민 상담을 하면 해결책부터 찾아주는 편이다.',
    weights: { logical: 1, emotional: -1 }
  },
  {
    id: 6,
    category: 'communication',
    question: '영화나 드라마 보다가 자주 눈물 찔끔한다.',
    weights: { emotional: 1, logical: -1 }
  },

  // 창의성/탐구 성향
  {
    id: 7,
    category: 'creativity',
    question: '새로운 걸 배우거나 시도하는 게 진짜 재밌다!',
    weights: { creative: 1, structured: -1, extrovert: 0.3 }
  },
  {
    id: 8,
    category: 'creativity',
    question: '퍼즐이나 미스터리를 풀 때 짜릿함을 느낀다.',
    weights: { logical: 1, structured: 0.5, static: 0.3 }
  },

  // 사회적 연결 성향 (리더/참여자)
  {
    id: 9,
    category: 'social',
    question: '모임에서 자연스럽게 리드하거나 분위기 메이커가 된다.',
    weights: { leader: 1, participant: -1, extrovert: 0.5 }
  },
  {
    id: 10,
    category: 'social',
    question: '사람들과 함께하되, 주도하기보다 편하게 따라가는 게 좋다.',
    weights: { participant: 1, leader: -1 }
  },
];
