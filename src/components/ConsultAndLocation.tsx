import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
  Send,
  TrainFront,
} from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

interface ConsultAndLocationProps {
  preselectedCourse: string | null;
}

const COURSE_OPTIONS = [
  '데이터분석·파이썬·바이브코딩 (국비)',
  '컴활 2급 통합국비',
  'ITQ 마스터 통합국비',
  '컴활 1급 실기',
  '정보처리(산업)기사·기능사',
  '사무자동화산업기사',
  '생성형 AI 주말특강',
  '프로그래밍(C·JAVA·Python)',
  'MOS 국제공인자격증',
];

const TIME_SLOTS = ['오전반 (09~13시)', '오후반 (14~17시)', '저녁반 (18:30~21:30)', '주말 특강 (토)'];

export function ConsultAndLocation({ preselectedCourse }: ConsultAndLocationProps) {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([
    '데이터분석·파이썬·바이브코딩 (국비)',
  ]);
  const [fundingType, setFundingType] = useState<'national' | 'regular'>('national');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedCourse) return;
    setSubmitted(false);
    setSelectedCourses((prev) =>
      prev.includes(preselectedCourse) ? prev : [preselectedCourse, ...prev],
    );
  }, [preselectedCourse]);

  const toggleCourse = (course: string) => {
    setSelectedCourses((prev) =>
      prev.includes(course) ? prev.filter((c) => c !== course) : [...prev, course],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ACADEMY_INFO.roadAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="consult" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Online Consultation Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <span className="text-xs font-extrabold tracking-wider text-blue-700 uppercase">
                ONLINE CONSULTATION
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
                정성껏 상담해 드리겠습니다
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                관심 과정과 희망 시간대를 선택하시면 개강 일정·수강료·국비지원 여부를 맞춤 안내해 드립니다.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-white p-6 text-center shadow-xs">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                    상담 신청이 접수되었습니다!
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    <strong className="text-slate-900">{name}</strong>님 ({phone})의 문의 내역이 확인되었습니다.
                    운영 시간 내 담당자가 빠르게 연락드리겠습니다.
                  </p>
                  <div className="mt-4 rounded-xl bg-slate-50 p-3 text-left text-xs text-slate-600">
                    <p>
                      <span className="font-bold text-slate-800">유형:</span>{' '}
                      {fundingType === 'national' ? '국비지원(내일배움카드)' : '일반/특강 과정'} ·{' '}
                      {timeSlot}
                    </p>
                    <p className="mt-1">
                      <span className="font-bold text-slate-800">희망 과정:</span>{' '}
                      {selectedCourses.join(', ') || '미선택'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 cursor-pointer rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-800"
                  >
                    추가 상담 신청하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Funding Type */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800">수강 유형</label>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setFundingType('national')}
                        className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-all ${
                          fundingType === 'national'
                            ? 'border-blue-600 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        국비지원 (내일배움카드)
                      </button>
                      <button
                        type="button"
                        onClick={() => setFundingType('regular')}
                        className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-all ${
                          fundingType === 'regular'
                            ? 'border-blue-600 bg-blue-50 text-blue-800'
                            : 'border-slate-200 bg-white text-slate-600'
                        }`}
                      >
                        일반 · 단기완성 · 특강
                      </button>
                    </div>
                  </div>

                  {/* Course Checkboxes */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800">
                      희망 교육과정 (중복 선택 가능)
                    </label>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {Array.from(
                        new Set([
                          ...(preselectedCourse ? [preselectedCourse] : []),
                          ...COURSE_OPTIONS,
                        ]),
                      ).map((course) => {
                        const checked = selectedCourses.includes(course);
                        return (
                          <button
                            key={course}
                            type="button"
                            onClick={() => toggleCourse(course)}
                            className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                              checked
                                ? 'border-blue-600 bg-blue-700 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                            }`}
                          >
                            {course}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label className="block text-xs font-extrabold text-slate-800">희망 시간대</label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                            timeSlot === slot
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="consult-name" className="block text-xs font-extrabold text-slate-800">
                        이름 *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="홍길동"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-phone" className="block text-xs font-extrabold text-slate-800">
                        연락처 *
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="consult-note" className="block text-xs font-extrabold text-slate-800">
                      문의사항 (선택)
                    </label>
                    <textarea
                      id="consult-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="목표 시험일, 내일배움카드 보유 여부 등"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-700 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-700/20 transition-all hover:bg-blue-800"
                  >
                    <Send className="h-4 w-4" />
                    <span>무료 상담 신청하기</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Location & Academy Info */}
          <div id="location" className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div>
                <span className="text-xs font-extrabold tracking-wider text-blue-700 uppercase">
                  LOCATION & HOURS
                </span>
                <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
                  대전 은행동 본원 오시는 길
                </h2>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  <TrainFront className="h-4 w-4 shrink-0" />
                  <span>{ACADEMY_INFO.landmark}</span>
                </p>

                {/* Crisp Interactive Subway & Building Map Card (Based on jeilinfo.com map2.gif & image_04_map.gif) */}
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 text-xs">
                    <span className="font-extrabold text-slate-800">
                      대전본원 약도 (중앙로역 8번 출구 바로 옆)
                    </span>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-bold text-blue-700">
                      한솔빌딩 옆 동남빌딩 3층
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 640 360"
                    className="h-64 w-full bg-slate-50 sm:h-72"
                    role="img"
                    aria-label="제일정보처리학원 대전본원 약도: 중앙로역 8번 출구 바로 옆 동남빌딩 3층, 한솔빌딩 옆, 구 갤러리아 동백점·메가시티존·중앙로지구대·밀라노21·대전역 방면 안내"
                  >
                    {/* Subtle urban block background */}
                    <rect x="0" y="0" width="640" height="360" fill="#f8fafc" />

                    {/* Blue Stream (대전천) toward Daejeon Station */}
                    <path
                      d="M 422 0 Q 445 140 480 280 L 502 360"
                      fill="none"
                      stroke="#bae6fd"
                      strokeWidth="24"
                    />
                    <path
                      d="M 422 0 Q 445 140 480 280 L 502 360"
                      fill="none"
                      stroke="#7dd3fc"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />

                    {/* Main Diagonal Roads intersecting at 중앙로역 (270, 195) */}
                    {/* SW(도청) <-> NE(대전역) */}
                    <line x1="25" y1="332" x2="590" y2="28" stroke="#cbd5e1" strokeWidth="30" strokeLinecap="round" />
                    <line x1="25" y1="332" x2="590" y2="28" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="8 6" />

                    {/* NW(중촌동) <-> SE(대흥동) */}
                    <line x1="78" y1="48" x2="468" y2="338" stroke="#cbd5e1" strokeWidth="26" strokeLinecap="round" />
                    <line x1="78" y1="48" x2="468" y2="338" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="8 6" />

                    {/* Direction Badges */}
                    <g>
                      <rect x="34" y="24" width="98" height="26" rx="13" fill="#475569" />
                      <text x="83" y="41" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                        ↖ 중촌동 방면
                      </text>
                    </g>
                    <g>
                      <rect x="18" y="318" width="90" height="26" rx="13" fill="#475569" />
                      <text x="63" y="335" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                        ↙ 도청 방면
                      </text>
                    </g>
                    <g>
                      <rect x="436" y="318" width="98" height="26" rx="13" fill="#475569" />
                      <text x="485" y="335" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                        대흥동 방면 ↘
                      </text>
                    </g>
                    <g>
                      <rect x="528" y="16" width="96" height="28" rx="8" fill="#334155" />
                      <text x="576" y="34" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
                        ↗ 대전역
                      </text>
                    </g>

                    {/* Station Intersection: 중앙로역 */}
                    <circle cx="270" cy="195" r="24" fill="#0f766e" stroke="#ffffff" strokeWidth="3" />
                    <text x="270" y="192" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">
                      1호선
                    </text>
                    <text x="270" y="205" textAnchor="middle" fill="#ccfbf1" fontSize="10.5" fontWeight="800">
                      중앙로역
                    </text>

                    {/* Exit 8 Pill right north of intersection */}
                    <rect x="218" y="136" width="76" height="24" rx="12" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
                    <text x="256" y="152" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
                      8번 출구
                    </text>

                    {/* Walking path from Exit 8 to 동남빌딩 3층 */}
                    <path
                      d="M 256 136 L 256 106"
                      fill="none"
                      stroke="#1d4ed8"
                      strokeWidth="3"
                      strokeDasharray="4 3"
                    />

                    {/* Academy Building Pin (North quadrant: 동남빌딩 3층) */}
                    <rect x="150" y="26" width="196" height="76" rx="14" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2.5" />
                    <text x="248" y="51" textAnchor="middle" fill="#ffffff" fontSize="14.5" fontWeight="800">
                      제일정보처리학원
                    </text>
                    <text x="248" y="70" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700">
                      동남빌딩 3층 (본죽 3층)
                    </text>
                    <text x="248" y="88" textAnchor="middle" fill="#dbeafe" fontSize="10.5" fontWeight="600">
                      ☎ 042-223-1171~2
                    </text>

                    {/* 한솔빌딩 (Immediately NE of 동남빌딩) */}
                    <rect x="336" y="106" width="82" height="30" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
                    <text x="377" y="125" textAnchor="middle" fill="#1e40af" fontSize="11.5" fontWeight="700">
                      한솔빌딩
                    </text>

                    {/* West Corner: 구) 갤러리아 동백점 */}
                    <rect x="64" y="168" width="128" height="32" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <text x="128" y="188" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
                      구) 갤러리아 동백점
                    </text>

                    {/* South Corner: 메가시티존 */}
                    <rect x="206" y="266" width="96" height="30" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <text x="254" y="285" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
                      메가시티존
                    </text>

                    {/* East Corner: 중앙로지구대 & 밀라노21 */}
                    <rect x="342" y="182" width="90" height="28" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <text x="387" y="200" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
                      중앙로지구대
                    </text>
                    <rect x="364" y="218" width="84" height="28" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <text x="406" y="236" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
                      밀라노21
                    </text>

                    {/* Across Stream: 우리은행 & 중앙시장 */}
                    <rect x="454" y="42" width="76" height="28" rx="8" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.2" />
                    <text x="492" y="60" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="700">
                      우리은행
                    </text>
                    <rect x="514" y="102" width="82" height="28" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <text x="555" y="120" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
                      중앙시장
                    </text>
                  </svg>

                  {/* Easy Walking Step Bar */}
                  <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 bg-slate-100/70 text-center text-[11px] font-semibold text-slate-700">
                    <div className="px-2 py-2">
                      <span className="font-extrabold text-teal-700">STEP 1.</span> 중앙로역 8번 출구
                    </div>
                    <div className="px-2 py-2">
                      <span className="font-extrabold text-blue-700">STEP 2.</span> 한솔빌딩 바로 옆
                    </div>
                    <div className="px-2 py-2">
                      <span className="font-extrabold text-slate-900">STEP 3.</span> 동남빌딩 3층
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3">
                    <div className="text-xs text-slate-700">
                      <p className="font-bold text-slate-900">{ACADEMY_INFO.roadAddress}</p>
                      <p className="text-slate-500">지번: {ACADEMY_INFO.jibunAddress}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copied ? '복사됨!' : '주소 복사'}</span>
                    </button>
                  </div>
                </div>

                {/* External Map Links */}
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <a
                    href="https://map.naver.com/p/search/대전%20중구%20은행동%20139-5"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>네이버 지도 길찾기</span>
                  </a>
                  <a
                    href="https://map.kakao.com/?q=대전%20중구%20은행동%20139-5"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50/70 py-2.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>카카오맵 길찾기</span>
                  </a>
                </div>
              </div>

              {/* Operating Hours & Direct Phone */}
              <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span>수업 및 상담 운영시간</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  {ACADEMY_INFO.hours.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-lg border border-slate-100 bg-white px-3 py-2"
                    >
                      <span className="text-slate-500">{h.label}</span>
                      <p className="mt-0.5 font-bold text-slate-900">{h.time}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 text-xs">
                  <div>
                    <span className="font-semibold text-slate-600">방문·전화 문의</span>
                    <span className="ml-2 rounded-md bg-blue-50 px-2 py-0.5 font-bold text-blue-700">
                      {ACADEMY_INFO.consultHours}
                    </span>
                  </div>
                  <a
                    href={ACADEMY_INFO.telHref}
                    className="inline-flex items-center gap-1 font-extrabold text-blue-700 hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{ACADEMY_INFO.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
