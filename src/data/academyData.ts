export type CourseCategory = 'all' | 'national' | 'ai-coding' | 'tech-cert' | 'oa';

export interface CourseItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  badge: string;
  badgeTone: 'blue' | 'orange' | 'emerald' | 'indigo';
  duration: string;
  schedule: string;
  tuition: string;
  fundingNote: string;
  summary: string;
  highlights: string[];
  curriculum: string[];
  targetAudience: string;
  openDate: string;
}

export interface NoticeItem {
  id: string;
  tag: '국비지원' | '일반특강' | '개강안내';
  tagTone: 'rose' | 'blue' | 'emerald';
  title: string;
  date: string;
  isPinned?: boolean;
  summary: string;
  details: string[];
}

export interface QnaItem {
  id: string;
  category: string;
  question: string;
  author: string;
  date: string;
  answered: boolean;
  answer?: string;
}

export interface JobItem {
  id: string;
  company: string;
  region: string;
  title: string;
  skills: string[];
  deadline: string;
  type: string;
}

export const ACADEMY_INFO = {
  name: '제일정보처리학원',
  engName: 'JEIL INFO ACADEMY',
  slogan: '자격증 1개월 단기완성부터 AI·데이터 실무까지',
  subSlogan: '수험생의 합격을 최우선으로, 한 번 등록으로 시험 전일까지 책임 지도합니다.',
  phone: '042-223-1171~2',
  telHref: 'tel:042-223-1171',
  fax: '042-716-1173',
  roadAddress: '대전광역시 중구 대종로 498번길 동남빌딩 3층',
  jibunAddress: '대전광역시 중구 은행동 139-5번지 동남빌딩 3층',
  landmark: '대전 지하철 1호선 중앙로역 8번 출구 바로 옆 (본죽 3층)',
  regNumber: '제동 1476호',
  bizNumber: '305-91-66356',
  ceo: '여인진',
  hours: [
    { label: '평일 오전', time: '10:00~12:00' },
    { label: '평일 오후', time: '14:00~16:00' },
    { label: '평일 저녁', time: '18:30~20:30' },
    { label: '주말(AI)특강', time: '오전 10:00~12:00' },
  ],
  consultHours: '오전 9:30~08:30 상담가능',
};

export const COURSE_CATEGORIES: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: '전체 과정' },
  { id: 'national', label: '국비지원(내일배움카드)' },
  { id: 'ai-coding', label: 'AI · 파이썬 · 코딩' },
  { id: 'tech-cert', label: '정보처리 · 사무자동화' },
  { id: 'oa', label: '컴활 · ITQ · MOS' },
];

export const COURSES: CourseItem[] = [
  {
    id: 'ai-data-vibe',
    title: 'AI 기반 데이터분석 (파이썬 · 머신러닝 · 바이브코딩)',
    shortTitle: '데이터분석 · 바이브코딩',
    category: 'national',
    categoryLabel: '국비지원 과정',
    badge: '90% 국비지원 · 27.01.04 개강',
    badgeTone: 'orange',
    duration: '3.5개월 과정',
    schedule: '평일 오전 09:00 ~ 13:50',
    tuition: '수강료 3,012,100원 (자비부담 약 30만원)',
    fundingNote: '참여수당 + 특별수당 최대 100만원 이내 지급 · 교재 무료 · 응시료 지원',
    summary:
      '파이썬 기초부터 머신러닝 데이터분석, 최신 AI 바이브코딩(Vibe Coding), 스마트홈·오피스 IoT 설계까지 한 번에 익히는 실전 취업·창업 트랙입니다.',
    highlights: [
      '국민내일배움카드 90% 국비지원',
      '전 과정 교재 무료 & 자격증 응시료 지원',
      '취업·창업 포트폴리오 1:1 밀착 지도',
    ],
    curriculum: [
      'Python 프로그래밍 기초 및 데이터 구조',
      'Pandas · NumPy 데이터 전처리 및 시각화',
      'AI 머신러닝 모델링 및 실무 데이터 분석',
      '바이브코딩(Vibe Coding) 기반 생성형 AI 앱 제작',
      '사물인터넷(IoT) 스마트홈 & 오피스 설계 프로젝트',
    ],
    targetAudience: '취업준비생, 비전공자, AI·데이터 직무 전환 희망자',
    openDate: '2027년 1월 4일 대개강',
  },
  {
    id: 'komhwal-2-national',
    title: '컴퓨터활용능력 2급 자격증 취득 통합국비과정',
    shortTitle: '컴활 2급 (국비통합)',
    category: 'national',
    categoryLabel: '국비지원 과정',
    badge: '내일배움카드 · 필기+실기',
    badgeTone: 'blue',
    duration: '30일 / 총 90시간 (일 3시간)',
    schedule: '오전 10:00~13:00 또는 저녁 18:30~21:20',
    tuition: '수강료 540,000원 (본인부담 0% ~ 55%)',
    fundingNote: '실업자·재직자 통합 국비과정 · 전용 교재 무료 제공',
    summary:
      '대한상공회의소 컴퓨터활용능력 2급 필기부터 스프레드시트 실기까지 빈출 함수와 실전 기출을 집중 훈련해 단기 합격을 완성합니다.',
    highlights: [
      '오전반·저녁반 선택 수강 가능',
      '필기·실기 원스톱 대비 & 교재 무료',
      '공기업·대기업 가산점 필수 자격증',
    ],
    curriculum: [
      '컴퓨터 일반 및 스프레드시트 핵심 이론 (필기)',
      '기본작업 · 계산작업 필수 함수 마스터',
      '분석작업 (피벗테이블 · 부분합 · 시나리오)',
      '기타작업 (매크로 · 차트 편집) 실전 모의고사',
    ],
    targetAudience: '내일배움카드 소지자 (실업자 · 재직자 · 대학생)',
    openDate: '매월 초 개강 (12월 1일 / 12월 31일)',
  },
  {
    id: 'itq-master-national',
    title: 'ITQ 마스터 (한글·엑셀·파워포인트) 통합국비과정',
    shortTitle: 'ITQ 마스터 (국비통합)',
    category: 'national',
    categoryLabel: '국비지원 과정',
    badge: '내일배움카드 · OA 실무',
    badgeTone: 'emerald',
    duration: '33일 / 총 100시간 (일 3시간)',
    schedule: '오후 14:00 ~ 17:00',
    tuition: '수강료 600,000원 (본인부담 0% ~ 55%)',
    fundingNote: '실업자·재직자 통합 국비과정 · 교재 무료 제공',
    summary:
      '사무 행정 및 실무 문서 작성의 3대 핵심인 아래아한글, 엑셀, 파워포인트를 체계적으로 익히고 국가공인 ITQ A등급 취득을 목표로 합니다.',
    highlights: [
      '문서작성 · 표/차트 · 프레젠테이션 완벽 대비',
      '컴퓨터 기초 입문자도 따라오는 단계별 실습',
      '수강생 전원 전용 교재 무료 제공',
    ],
    curriculum: [
      '아래아한글: 스타일, 표/차트, 수식, 문서작성 능력평가',
      '한셀/엑셀: 조건부서식, 함수, 목표값찾기, 피벗테이블',
      '파워포인트: 마스터 슬라이드, 도형·스마트아트, 애니메이션',
      '실전 기출문제 시간 내 완성 집중 트레이닝',
    ],
    targetAudience: '사무직 취업·이직 준비생, 실무 OA 기초가 필요한 분',
    openDate: '매월 초 개강 (상시 모집)',
  },
  {
    id: 'genai-weekend',
    title: '생성형 AI 주말 특강 (기초부터 실무까지)',
    shortTitle: '생성형 AI 특강',
    category: 'ai-coding',
    categoryLabel: 'AI · 코딩 · 데이터',
    badge: '주말 특강 · 직장인 인기',
    badgeTone: 'indigo',
    duration: '1개월 완성 (주 1회)',
    schedule: '매주 토요일 10:00 ~ 12:00',
    tuition: '수강료 200,000원',
    fundingNote: '교재 및 실습 프롬프트 가이드 무료 제공',
    summary:
      'ChatGPT, 이미지·문서 자동화, AI 업무 프롬프트 설계까지 초보자도 주말 2시간 투자로 실무에 바로 적용할 수 있는 집중 특강입니다.',
    highlights: [
      '비전공자 눈높이 1:1 실습 코칭',
      '보고서·엑셀·기획서 작성 시간 70% 단축',
      '바이브코딩을 활용한 간단한 업무 도구 제작 맛보기',
    ],
    curriculum: [
      '생성형 AI 원리와 정확한 프롬프트 엔지니어링',
      '문서 요약, 보고서 작성, 이메일·기획 자동화',
      '데이터 정리 및 AI 기반 시각화 활용법',
      '나만의 업무용 AI 워크플로우 구축 실습',
    ],
    targetAudience: '직장인, 자영업자, 대학생, AI 입문자',
    openDate: '매월 첫째 주 토요일 개강',
  },
  {
    id: 'coding-python-java',
    title: '컴퓨터 프로그래밍 과정 (C · JAVA · Python · IoT)',
    shortTitle: '파이썬 · 코딩 · IoT',
    category: 'ai-coding',
    categoryLabel: 'AI · 코딩 · 데이터',
    badge: '기초~고급 · 학생코딩',
    badgeTone: 'blue',
    duration: '1개월 단위 과정',
    schedule: '평일 주간·저녁반 맞춤 편성',
    tuition: '1개월 350,000원 (초·중·고 기초 블록코딩 200,000원)',
    fundingNote: '수준별 맞춤 커리큘럼 · 전 과목 교재 무료',
    summary:
      'C언어, JAVA, Python부터 빅데이터 분석, 바이브코딩, 사물인터넷(IoT), 초·중·고 학생 대상 기초 블록코딩까지 개인 수준에 맞춰 지도합니다.',
    highlights: [
      '기초 / 중급 / 고급 개인별 진도 관리',
      '전공 대비, 코딩테스트, 프로젝트 실습',
      '학생 기초 블록코딩반 별도 운영',
    ],
    curriculum: [
      '프로그래밍 문법 및 알고리즘 사고력 훈련',
      'Python / C / JAVA 언어별 핵심 프로젝트',
      '데이터 수집·분석 및 AI 연동 실습',
      '사물인터넷(IoT) 센서 제어 및 미니 프로젝트',
    ],
    targetAudience: '전공/비전공 대학생, 개발 입문자, 초·중·고 학생',
    openDate: '매주 월요일 · 매달 초 상시 개강',
  },
  {
    id: 'info-processing-cert',
    title: '정보처리(산업)기사 · 기능사 필기 / 실기 완성반',
    shortTitle: '정보처리(산업)기사',
    category: 'tech-cert',
    categoryLabel: '국가기술자격',
    badge: '1개월 완성 · 시험전일 수강',
    badgeTone: 'orange',
    duration: '1개월 완성 (시험 전일까지 수강)',
    schedule: '평일 오후 / 저녁반 (주 3~5회)',
    tuition: '방문·전화 맞춤 안내 (교재 무료)',
    fundingNote: '한 번 등록으로 해당 회차 시험 전일까지 책임 수강',
    summary:
      '20년 이상 축적된 합격 노하우로 정보처리기사·산업기사·기능사 필기 핵심 이론과 실기 알고리즘·SQL·프로그래밍을 최단기간에 정복합니다.',
    highlights: [
      '한 번 등록으로 시험 전일까지 추가 비용 없이 수강',
      '실기 코딩(C/Java/Python) · SQL 집중 특강',
      '최신 출제기준 반영 자체 요약집 무료 제공',
    ],
    curriculum: [
      '소프트웨어 설계 & 데이터베이스 구축 핵심 정리',
      'SQL 응용 및 데이터베이스 실무 쿼리 연습',
      'C / JAVA / Python 실기 코드 추적 및 디버깅',
      '최신 기출문제 풀이 및 1:1 오답 클리닉',
    ],
    targetAudience: 'IT 취업·학점은행제·공무원 가산점 준비생',
    openDate: '매주 월요일 상시 개강',
  },
  {
    id: 'office-automation-cert',
    title: '사무자동화산업기사 실기 집중 완성반',
    shortTitle: '사무자동화산업기사',
    category: 'tech-cert',
    categoryLabel: '국가기술자격',
    badge: '최단기 자격 취득 보장',
    badgeTone: 'blue',
    duration: '1개월 완성',
    schedule: '평일 오후 / 저녁 19:30~21:30',
    tuition: '방문·전화 맞춤 안내 (교재 무료)',
    fundingNote: '엑셀 · 액세스 · 파워포인트 작업형 실기 1:1 코칭',
    summary:
      '비전공자도 비교적 단기간에 취득할 수 있는 유망 국가기술자격! 시험장에서 실수하기 쉬운 감점 포인트를 짚어 완벽한 합격을 이끕니다.',
    highlights: [
      '컴활보다 높은 실기 합격률 & 명확한 출제 패턴',
      '엑셀 · 액세스 · 파워포인트 통합 실전 연습',
      '시험 직전 모의테스트로 시간 안배 완성',
    ],
    curriculum: [
      '스프레드시트(엑셀) 함수 및 차트 작성 규격',
      '데이터베이스(액세스) 테이블·쿼리·폼·보고서 설계',
      '프레젠테이션(파워포인트) 도식화 및 매크로',
      '실전 기출 10회분 타임어택 모의고사',
    ],
    targetAudience: '사무·행정직 취업 준비생, 학점 인정 필요자',
    openDate: '매주 월요일 상시 개강',
  },
  {
    id: 'komhwal-regular',
    title: '컴퓨터활용능력 1급 · 2급 / 워드 / ITQ 단과반',
    shortTitle: '컴활 1·2급 / 단과반',
    category: 'oa',
    categoryLabel: '컴활 · ITQ · MOS',
    badge: '4주 완성 · 저녁반 운영',
    badgeTone: 'emerald',
    duration: '4주 완성',
    schedule: '1급 월·수·목 18:30~21:30 / 단과 화·목·월·수반',
    tuition: '1급 실기 350,000원 / 2급·워드·ITQ 단과 200,000원',
    fundingNote: '전 과목 교재 무료 제공 · 재수강/보충 케어 지원',
    summary:
      '단기간에 점수가 필요한 직장인과 대학생을 위한 핵심 단과반입니다. 컴활 1급 실기 VBA·액세스부터 ITQ·워드프로세서까지 필요한 과목만 선택 수강하세요.',
    highlights: [
      '컴활 1급 실기(엑셀+액세스+프로시저) 집중 케어',
      'ITQ 한글·파워포인트(화/목), 엑셀(월/수) 4주 완성',
      '전 과목 교재 무료 제공',
    ],
    curriculum: [
      '컴활 1급: 고급함수, 배열수식, ADO/프로시저, 액세스 쿼리',
      '컴활 2급: 필수 함수, 피벗테이블, 매크로 및 차트',
      'ITQ / 워드프로세서: 문서편집, 표·스타일, 기출 100% 정복',
    ],
    targetAudience: '단기 자격증 취득이 시급한 취업준비생 · 직장인 · 학생',
    openDate: '매주·매달 초 상시 개강',
  },
  {
    id: 'mos-official',
    title: 'MOS 국제공인자격증 공식 대비반',
    shortTitle: 'MOS 국제공인자격증',
    category: 'oa',
    categoryLabel: '컴활 · ITQ · MOS',
    badge: 'MOS 공식지정학원',
    badgeTone: 'indigo',
    duration: '4주 단기 완성',
    schedule: '평일 오후 / 저녁반 (수준별 맞춤)',
    tuition: '방문·전화 맞춤 안내',
    fundingNote: 'Microsoft Office Specialist 공식 지정 교육기관',
    summary:
      '마이크로소프트 공식 인증 MOS 지정학원만의 실전 환경 그대로! Word, Excel, PowerPoint 국제공인자격증을 가장 빠르게 취득할 수 있습니다.',
    highlights: [
      'Microsoft Office Specialist 공식 지정 학원',
      '실제 시험 환경과 동일한 모의 프로그램 연습',
      '외국계 기업·글로벌 역량·대학 졸업인증 최적화',
    ],
    curriculum: [
      'MOS Excel Core / Expert 실전 기능 마스터',
      'MOS PowerPoint 핵심 디자인 및 슬라이드 쇼',
      'MOS Word 문서 서식, 참조, 공동작업 기능',
    ],
    targetAudience: '대학생(졸업요건), 외국계 기업 및 사무직 지원자',
    openDate: '매주 월요일 상시 개강',
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'n-1118',
    tag: '국비지원',
    tagTone: 'rose',
    title: '★90% 국비지원 - AI 데이터분석(파이썬·바이브코딩) 2027년 1월 4일 대개강',
    date: '2026-12-01',
    isPinned: true,
    summary:
      'AI기반 데이터분석(머신러닝)과 스마트홈 & 오피스설계(Python, 바이브코딩, 사물인터넷 IoT) 과정을 모집합니다.',
    details: [
      '교육기간: 2027년 1월 4일 개강 (3.5개월 / 오전 09:00 ~ 오후 13:50)',
      '수강료: 3,012,100원 (90% 국비지원 → 자비부담 약 30만원)',
      '특전: 참여수당 + 특별수당 최대 100만원 이내 지급, 교재 무료, 자격증 응시료 지원',
      '지원: 수료 후 취업·창업 밀착 연계 지원',
    ],
  },
  {
    id: 'n-1117',
    tag: '일반특강',
    tagTone: 'blue',
    title: '[일반] 컴활 1·2급 / ITQ / OA기초 / 생성형 AI 12월 특강 모집',
    date: '2026-11-28',
    isPinned: true,
    summary:
      '전 과목 교재 무료! 매주·매달 초 상시 개강으로 원하는 시간대에 단기 자격증 취득이 가능합니다.',
    details: [
      '컴활 1급 실기반: 월·수·목 저녁 18:30~21:30 (1개월 35만원)',
      '컴활 2급 실기반 / ITQ 단과 / 워드 실기반: 각 4주 20만원',
      '생성형 AI(주말) 특강: 토요일 오전 10:00~12:00 (1개월 20만원)',
      '컴퓨터프로그래밍(C, JAVA, Python, 빅데이터, 바이브코딩, IoT): 1개월 35만원',
    ],
  },
  {
    id: 'n-1116',
    tag: '개강안내',
    tagTone: 'rose',
    title: '국비(실업자·근로자 내일배움카드 통합) 12월 1일 개강 안내',
    date: '2026-11-24',
    summary:
      '국민내일배움카드 소지자라면 누구나 실업자·재직자 구분 없이 수강할 수 있는 12월 개강반 안내입니다.',
    details: [
      '컴퓨터활용능력 2급 자격증 취득과정(필기·실기): 30일 90시간 (오전 10:00 / 저녁 18:30)',
      'ITQ(한글·엑셀·파워포인트) 자격증 취득과정: 33일 100시간 (오후 14:00~17:00)',
      '수강료 지원: 자비부담 무료 ~ 최대 55% (유형별 상이), 전 과정 교재 무료',
    ],
  },
  {
    id: 'n-1115',
    tag: '개강안내',
    tagTone: 'emerald',
    title: '국비(실업자·근로자 내일배움카드) 12월 31일 연말 특별 개강',
    date: '2026-11-20',
    summary:
      '연말·새해 목표를 세운 수험생을 위한 컴활 2급 및 ITQ 통합 국비과정 추가 개강 일정입니다.',
    details: [
      '개강일: 12월 31일 (선착순 정원 마감)',
      '카드 미발급 시 고용24(고용센터) 발급 절차 1:1 안내 가능',
      '문의: 042-223-1171~2 (대전 중앙로역 8번 출구 바로 옆)',
    ],
  },
  {
    id: 'n-1114',
    tag: '일반특강',
    tagTone: 'blue',
    title: '[일반] 생성형 AI 특강 / 파이썬 / 빅데이터 분석과정 상시 모집',
    date: '2026-11-15',
    summary:
      '기초 코딩부터 실무형 AI 도구, 데이터 분석까지 실력 있는 전임 강사진이 1:1 맞춤 지도합니다.',
    details: [
      '기초/중급/고급 맞춤형 진도 운영',
      '초·중·고 학생을 위한 기초 블록코딩 과정(1개월 20만원) 동시 운영',
    ],
  },
];

export const INITIAL_QNA: QnaItem[] = [
  {
    id: 'q-1',
    category: '자격증/코딩',
    question: '프로그래밍 기능사(정보처리기능사) 강의 시간표와 수강료가 궁금합니다.',
    author: '김**',
    date: '2026-11-26',
    answered: true,
    answer:
      '안녕하세요, 제일정보처리학원입니다. 정보처리기능사 필기·실기반은 평일 오후/저녁 시간대로 매주 월요일 개강하며, 한 번 등록으로 시험 전일까지 수강 가능합니다. 자세한 시간표는 042-223-1171 또는 상담신청을 통해 안내해 드리고 있습니다.',
  },
  {
    id: 'q-2',
    category: '컴활 1급',
    question: '컴활 1급 실기 관련 질문합니다. 비전공자도 1개월 안에 가능한가요?',
    author: '박**',
    date: '2026-11-21',
    answered: true,
    answer:
      '네, 가능합니다! 월·수·목 저녁 18:30~21:30 집중반에서 엑셀 함수·프로시저와 액세스 쿼리/보고서를 단계별로 실습합니다. 수업 외 자습 보충과 1:1 질의응답으로 비전공자 합격률도 매우 높습니다.',
  },
  {
    id: 'q-3',
    category: '국가기술자격',
    question: '정보처리산업기사 실기 코딩 파트가 어려운데 기초부터 알려주시나요?',
    author: '이**',
    date: '2026-11-18',
    answered: true,
    answer:
      '물론입니다. 실기에 출제되는 C, JAVA, Python 기초 문법부터 포인터·클래스·SQL까지 비전공자 눈높이에서 차근차근 짚어드립니다.',
  },
];

export const JOB_LISTINGS: JobItem[] = [
  {
    id: 'j-1',
    company: '대전 유성구 연구기관(KAIST 인근) 행정지원팀',
    region: '대전 유성구',
    title: '연구행정 및 문서관리·엑셀 데이터 정산 담당자 채용',
    skills: ['컴퓨터활용능력', '한글/엑셀', 'ITQ'],
    deadline: '상시채용 (2026.12)',
    type: '정규직 / 계약직',
  },
  {
    id: 'j-2',
    company: '중부권 스마트 IT 솔루션 기업',
    region: '대전 중구/서구',
    title: '파이썬 데이터 분석 및 백오피스 운영 신입 채용',
    skills: ['Python', '데이터분석', '정보처리기사'],
    deadline: '2026-12-20',
    type: '정규직',
  },
  {
    id: 'j-3',
    company: '대전 소재 제조·유통 중견기업',
    region: '대전 대덕구',
    title: '총무·회계 전산 및 OA 사무자동화 실무자 모집',
    skills: ['사무자동화산업기사', 'MOS', '엑셀 실무'],
    deadline: '2026-12-15',
    type: '정규직',
  },
];

export const EXTERNAL_PARTNERS = [
  {
    name: '한국산업인력공단 (Q-Net)',
    desc: '국가기술자격 원서접수·시험일정',
    url: 'https://www.q-net.or.kr',
  },
  {
    name: '대한상공회의소 자격평가',
    desc: '컴활·워드 상시시험 접수',
    url: 'https://license.korcham.net',
  },
  {
    name: '고용24 (구 워크넷)',
    desc: '내일배움카드 신청·취업지원',
    url: 'https://www.work24.go.kr',
  },
  {
    name: 'MOS 공식 지정 시험센터',
    desc: 'Microsoft Office Specialist',
    url: 'https://www.ybmit.com',
  },
];
