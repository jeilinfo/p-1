import { ArrowRight, Award, BookOpenCheck, CheckCircle2, Cpu, Monitor, ShieldCheck, Sparkles } from 'lucide-react';
import { COURSES, CourseItem } from '../data/academyData';
import heroAcademyImg from '../assets/hero-academy.jpg';

interface HeroSectionProps {
  onSelectCourse: (course: CourseItem) => void;
  onOpenConsult: () => void;
}

export function HeroSection({ onSelectCourse, onOpenConsult }: HeroSectionProps) {
  const featuredAiCourse = COURSES[0];
  const featuredOaCourse = COURSES[1];

  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-10 pb-16 sm:pt-14 sm:pb-20">
      {/* Subtle architectural background */}
      <div className="bg-grid-slate pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
                <Monitor className="h-3.5 w-3.5 text-blue-600" />
                컴퓨터학원
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                내일배움카드 인증기관
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                <Award className="h-3.5 w-3.5 text-amber-600" />
                산대특국비 인증기관
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800">
                <Cpu className="h-3.5 w-3.5 text-indigo-600" />
                AI전문학원
              </span>
            </div>

            <h1 className="break-keep text-2xl leading-[1.3] font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
              컴퓨터교육의 모든것
              <br />
              <span className="text-blue-700">기초부터 실무 자격증 취업까지 한곳에서</span>
              <span className="mt-2.5 block bg-gradient-to-r from-blue-700 via-indigo-600 to-amber-500 bg-clip-text text-lg leading-snug font-extrabold text-transparent sm:text-2xl lg:text-[25px]">
                AI · 엑셀 · 한글 · 파포 · 컴활 · 동영상제작 · 파이썬 · 데이터분석
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              대전 은행동에서 20년 이상 수험생의 합격을 지켜온{' '}
              <strong className="font-bold text-slate-900">제일정보처리학원</strong>입니다.
              전통 국가기술자격·OA 과정부터 최신 생성형 AI, 데이터분석, 바이브코딩 국비지원까지
              현장 실무형 커리큘럼으로 최단기간 목표 달성을 돕습니다.
            </p>

            {/* Key Value Pills */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
              {[
                '기초부터 자격증까지',
                '편리한 교통',
                '최신 컴퓨터 실습',
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 shadow-xs"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-700/20 transition-all hover:bg-blue-800 active:scale-[0.98]"
              >
                <span>1:1 무료 수강상담 신청</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-bold text-slate-800 transition-colors hover:border-blue-300 hover:bg-slate-50"
              >
                <BookOpenCheck className="h-4 w-4 text-blue-600" />
                <span>개강 과정 전체보기</span>
              </a>
            </div>
          </div>

          {/* Right Visual + Featured Intake Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/70">
              <div className="relative overflow-hidden rounded-2xl bg-slate-900 aspect-[4/3]">
                <img
                  src={heroAcademyImg}
                  alt="제일정보처리학원 IT·AI·데이터분석 교육 비주얼 배경"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-500 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                    <Sparkles className="h-3 w-3" />
                    2026~2027 HOT 개강
                  </span>
                  <p className="mt-1.5 text-lg font-bold leading-snug">
                    기초 · 실무 · 자격증 · 취업 연계 교육
                  </p>
                  <p className="text-xs text-slate-200">
                    오전 · 오후 · 저녁 · 주말 특강 맞춤 시간표 운영
                  </p>
                </div>
              </div>

              {/* Quick Intake Highlights */}
              <div className="mt-3 space-y-2">
                <button
                  type="button"
                  onClick={() => onSelectCourse(featuredAiCourse)}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-orange-200/80 bg-orange-50/70 px-4 py-3 text-left transition-colors hover:bg-orange-100/70"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-orange-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        국비 90%
                      </span>
                      <span className="text-xs font-bold text-orange-900">2027.01.04 대개강</span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      AI 데이터분석 (파이썬 · 바이브코딩 · IoT)
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-orange-700" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectCourse(featuredOaCourse)}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-blue-200/80 bg-blue-50/70 px-4 py-3 text-left transition-colors hover:bg-blue-100/70"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-blue-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        12월 개강
                      </span>
                      <span className="text-xs font-bold text-blue-900">내일배움카드 · 일반</span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      컴활 1·2급 / ITQ / 생성형 AI 주말특강
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-blue-700" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
