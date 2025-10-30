// 설문 카테고리
export type SurveyCategory = 'energy' | 'communication' | 'activity' | 'creativity' | 'social';

// 성격 유형 점수
export interface PersonalityScores {
  introvert: number;  // 내향성
  extrovert: number;  // 외향성
  logical: number;    // 논리형
  emotional: number;  // 감성형
  static: number;     // 정적
  active: number;     // 활동적
  structured: number; // 계획형
  creative: number;   // 창의형
  leader: number;     // 리더형
  participant: number; // 참여형
}

// 설문 질문
export interface SurveyQuestion {
  id: number;
  category: SurveyCategory;
  question: string;
  // 각 점수에 대한 가중치
  weights: {
    [K in keyof PersonalityScores]?: number;
  };
}

// 사용자 답변
export interface UserAnswer {
  questionId: number;
  score: number; // 1~5 (전혀 아니다 ~ 매우 그렇다)
}

// 결과 유형
export type PersonalityType =
  | 'sensitive-explorer'     // 감성형 탐색가
  | 'active-leader'          // 활동형 리더
  | 'logical-analyst'        // 논리형 분석가
  | 'social-adventurer'      // 사교형 탐험가
  | 'balanced-harmonizer';   // 균형형 조화자

// 취미 추천
export interface HobbyRecommendation {
  name: string;
  description: string;
  icon: string;
}

// 결과 데이터
export interface SurveyResult {
  type: PersonalityType;
  title: string;
  description: string;
  traits: string[];
  hobbies: HobbyRecommendation[];
}
