import { UserAnswer, PersonalityScores, PersonalityType } from '@/types/survey';
import { surveyQuestions } from '@/data/surveyQuestions';

export function analyzeSurvey(answers: UserAnswer[]): PersonalityType {
  // 점수 초기화
  const scores: PersonalityScores = {
    introvert: 0,
    extrovert: 0,
    logical: 0,
    emotional: 0,
    static: 0,
    active: 0,
    structured: 0,
    creative: 0,
    leader: 0,
    participant: 0,
  };

  // 각 답변에 대해 가중치 계산
  answers.forEach((answer) => {
    const question = surveyQuestions.find(q => q.id === answer.questionId);
    if (!question) return;

    // 점수는 1~5, 중립(3)을 기준으로 -2 ~ +2로 변환
    const normalizedScore = answer.score - 3;

    // 각 가중치에 대해 점수 계산
    Object.entries(question.weights).forEach(([key, weight]) => {
      if (weight !== undefined) {
        scores[key as keyof PersonalityScores] += normalizedScore * weight;
      }
    });
  });

  // 유형 결정
  return determinePersonalityType(scores);
}

function determinePersonalityType(scores: PersonalityScores): PersonalityType {
  // 각 축의 우세한 쪽 결정
  const isIntrovert = scores.introvert > scores.extrovert;
  const isEmotional = scores.emotional > scores.logical;
  const isCreative = scores.creative > scores.structured;
  const isActive = scores.active > scores.static;
  const isLeader = scores.leader > scores.participant;

  // 점수 차이가 작으면 균형형
  const energyDiff = Math.abs(scores.introvert - scores.extrovert);
  const emotionDiff = Math.abs(scores.emotional - scores.logical);
  const creativeDiff = Math.abs(scores.creative - scores.structured);
  const activityDiff = Math.abs(scores.active - scores.static);
  const socialDiff = Math.abs(scores.leader - scores.participant);

  const avgDiff = (energyDiff + emotionDiff + creativeDiff + activityDiff + socialDiff) / 5;

  // 평균 차이가 3 이하면 균형형
  if (avgDiff < 3) {
    return 'balanced-harmonizer';
  }

  // 감성형 탐색가: 내향적 + 감정형 + 창의적
  if (isIntrovert && isEmotional && isCreative) {
    return 'sensitive-explorer';
  }

  // 활동형 리더: 외향적 + 활동적 + 리더
  if (!isIntrovert && isActive && isLeader) {
    return 'active-leader';
  }

  // 논리형 분석가: 내향적 + 논리형 + 정적
  if (isIntrovert && !isEmotional && !isActive) {
    return 'logical-analyst';
  }

  // 사교형 탐험가: 외향적 + 감정형 + 창의적
  if (!isIntrovert && isEmotional && isCreative) {
    return 'social-adventurer';
  }

  // 기본값: 점수에 따라 가장 가까운 유형 선택
  const typeScores = {
    'sensitive-explorer':
      (isIntrovert ? 1 : 0) +
      (isEmotional ? 1 : 0) +
      (isCreative ? 1 : 0),
    'active-leader':
      (!isIntrovert ? 1 : 0) +
      (isActive ? 1 : 0) +
      (isLeader ? 1 : 0),
    'logical-analyst':
      (isIntrovert ? 1 : 0) +
      (!isEmotional ? 1 : 0) +
      (!isActive ? 1 : 0),
    'social-adventurer':
      (!isIntrovert ? 1 : 0) +
      (isEmotional ? 1 : 0) +
      (isCreative ? 1 : 0),
  };

  // 가장 높은 점수의 유형 반환
  const maxType = Object.entries(typeScores).reduce((max, [type, score]) =>
    score > max.score ? { type: type as PersonalityType, score } : max,
    { type: 'balanced-harmonizer' as PersonalityType, score: 0 }
  );

  return maxType.type;
}

// 디버깅용 점수 확인 함수
export function getDetailedScores(answers: UserAnswer[]): PersonalityScores {
  const scores: PersonalityScores = {
    introvert: 0,
    extrovert: 0,
    logical: 0,
    emotional: 0,
    static: 0,
    active: 0,
    structured: 0,
    creative: 0,
    leader: 0,
    participant: 0,
  };

  answers.forEach((answer) => {
    const question = surveyQuestions.find(q => q.id === answer.questionId);
    if (!question) return;

    const normalizedScore = answer.score - 3;

    Object.entries(question.weights).forEach(([key, weight]) => {
      if (weight !== undefined) {
        scores[key as keyof PersonalityScores] += normalizedScore * weight;
      }
    });
  });

  return scores;
}
