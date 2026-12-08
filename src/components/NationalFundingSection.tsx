import { CreditCard, GraduationCap, Wallet, ArrowRight, CheckCircle2 } from 'lucide-react';

interface NationalFundingSectionProps {
  onOpenConsult: () => void;
}

const STEPS = [
  {
    step: '01',
    title: '내일배움카드 신청',
    desc: '고용24(work24.go.kr) 온라인 또는 관할 고용센터에서 국민내일배움카드 발급 신청',
  },
  {
    step: '02',
    title: '학원 맞춤 상담',
    desc: '본인의 지원 유형(실업자·재직자)과 목표 자격증·취업 일정에 맞는 시간표 배정',
  },
  {
    step: '03',
    title: '수강신청 및 개강',
    desc: 'HRD-Net/고용24 수강신청 완료 후 전 과목 교재 무료 수령 및 수업 시작',
  },
  {
    step: '04',
    title: '자격 취득 · 취업 연계',
    desc: '응시료 지원(해당 과정) 및 대전·중부권 유관 기업 채용 정보 1:1 매칭',
  },
];

export function NationalFundingSection({ onOpenConsult }: NationalFundingSectionProps) {
  return (
    <section id="funding" className="bg-slate-900 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Explanation */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold text-blue-300">
              <CreditCard className="h-3.5 w-3.5" />
              국민내일배움카드 산대특국비지원
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
              구직자부터 직장인까지
              <br />
              <span className="text-amber-400">최대 90~100% 국비지원</span> 혜택
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              실업자·근로자 구분 없이 국민내일배움카드 한 장으로 AI 데이터분석, 파이썬·바이브코딩,
              컴퓨터활용능력 2급, ITQ 마스터 과정까지 부담 없이 수강하세요.
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  icon: Wallet,
                  title: '훈련장려금 · 특별수당 지급',
                  desc: 'AI 데이터분석 과정 기준 참여수당+특별수당 최대 100만원 이내 지급',
                },
                {
                  icon: GraduationCap,
                  title: '교재 무료 & 응시료 지원',
                  desc: '전 과정 교재 무료 제공 및 과정별 자격증 응시료·취업/창업 지원',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-3.5 rounded-2xl border border-slate-800 bg-slate-800/60 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-950 transition-colors hover:bg-amber-300"
              >
                <span>내 국비지원 비율 확인하기</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://www.work24.go.kr"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-5 py-3 text-sm font-bold text-slate-200 transition-colors hover:bg-slate-800"
              >
                <span>고용24 바로가기</span>
              </a>
            </div>
          </div>

          {/* Right 4-Step Guide */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-800 bg-slate-800/50 p-6 transition-colors hover:border-blue-500/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-extrabold text-blue-400">
                      {item.step}
                    </span>
                    <CheckCircle2 className="h-5 w-5 text-slate-600" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-right text-xs text-slate-400">
              * 카드 발급이 처음이신가요? 학원으로 전화(042-223-1171) 주시면 발급 절차를 친절히 안내해 드립니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
