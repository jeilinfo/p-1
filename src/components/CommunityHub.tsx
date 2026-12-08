import { FormEvent, useState } from 'react';
import {
  Bell,
  Briefcase,
  ChevronDown,
  ExternalLink,
  MessageSquare,
  Plus,
  X,
} from 'lucide-react';
import {
  EXTERNAL_PARTNERS,
  INITIAL_QNA,
  JOB_LISTINGS,
  NOTICES,
  NoticeItem,
  QnaItem,
} from '../data/academyData';

type HubTab = 'notice' | 'qna' | 'jobs';

const TAG_TONE: Record<NoticeItem['tagTone'], string> = {
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export function CommunityHub() {
  const [activeTab, setActiveTab] = useState<HubTab>('notice');
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [qnaList, setQnaList] = useState<QnaItem[]>(INITIAL_QNA);
  const [openQnaId, setOpenQnaId] = useState<string | null>(INITIAL_QNA[0]?.id ?? null);
  const [showAskForm, setShowAskForm] = useState(false);
  const [askAuthor, setAskAuthor] = useState('');
  const [askCategory, setAskCategory] = useState('수강/시간표');
  const [askQuestion, setAskQuestion] = useState('');

  const handleAskSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!askQuestion.trim()) return;
    const newItem: QnaItem = {
      id: `q-${Date.now()}`,
      category: askCategory,
      question: askQuestion.trim(),
      author: askAuthor.trim() || '방문자',
      date: '2026-12-02',
      answered: false,
    };
    setQnaList((prev) => [newItem, ...prev]);
    setAskQuestion('');
    setAskAuthor('');
    setShowAskForm(false);
    setOpenQnaId(newItem.id);
  };

  return (
    <section id="community" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-extrabold tracking-wider text-blue-700 uppercase">
              NOTICE & COMMUNITY
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              개강 소식 · 질문과 답변 · 채용 연계
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              최신 개강 일정과 수험생 질문, 대전 지역 기업·기관 채용 정보를 한눈에 확인하세요.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            {[
              { id: 'notice' as const, label: '공지사항', icon: Bell },
              { id: 'qna' as const, label: '질문과 답변', icon: MessageSquare },
              { id: 'jobs' as const, label: '채용정보', icon: Briefcase },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active ? 'bg-blue-700 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Main Board Area */}
          <div className="min-w-0 lg:col-span-8">
            {activeTab === 'notice' && (
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-xs">
                {NOTICES.map((notice) => (
                  <button
                    key={notice.id}
                    type="button"
                    onClick={() => setSelectedNotice(notice)}
                    className="flex w-full cursor-pointer flex-col justify-between gap-2 p-5 text-left transition-colors hover:bg-blue-50/40 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${TAG_TONE[notice.tagTone]}`}
                        >
                          {notice.tag}
                        </span>
                        {notice.isPinned && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                            주요공지
                          </span>
                        )}
                        <span className="text-xs text-slate-400">{notice.date}</span>
                      </div>
                      <h3 className="mt-2 truncate text-sm font-bold text-slate-900 sm:text-base">
                        {notice.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-slate-500">{notice.summary}</p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-blue-700">자세히 보기 →</span>
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'qna' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">자주 묻는 질문 & 1:1 Q&A</h3>
                    <p className="text-xs text-slate-500">
                      수업 진도, 자격증 난이도, 국비지원 여부를 편하게 질문해 주세요.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAskForm((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>질문 등록</span>
                  </button>
                </div>

                {showAskForm && (
                  <form
                    onSubmit={handleAskSubmit}
                    className="mt-4 space-y-3 rounded-xl border border-blue-200 bg-blue-50/50 p-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={askAuthor}
                        onChange={(e) => setAskAuthor(e.target.value)}
                        placeholder="작성자명 (예: 홍길동)"
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-500"
                      />
                      <select
                        value={askCategory}
                        onChange={(e) => setAskCategory(e.target.value)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-500"
                      >
                        <option>수강/시간표</option>
                        <option>국비지원/내일배움카드</option>
                        <option>컴활/ITQ/MOS</option>
                        <option>정보처리/코딩/AI</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      required
                      value={askQuestion}
                      onChange={(e) => setAskQuestion(e.target.value)}
                      placeholder="궁금한 내용을 입력해 주세요."
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-500"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAskForm(false)}
                        className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/60"
                      >
                        취소
                      </button>
                      <button
                        type="submit"
                        className="cursor-pointer rounded-lg bg-blue-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-blue-800"
                      >
                        질문 올리기
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-4 divide-y divide-slate-100">
                  {qnaList.map((item) => {
                    const isOpen = openQnaId === item.id;
                    return (
                      <div key={item.id} className="py-3.5">
                        <button
                          type="button"
                          onClick={() => setOpenQnaId(isOpen ? null : item.id)}
                          className="flex w-full cursor-pointer items-center justify-between gap-3 text-left"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[11px]">
                              <span
                                className={`rounded px-1.5 py-0.5 font-bold ${
                                  item.answered
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {item.answered ? '답변완료' : '답변대기'}
                              </span>
                              <span className="font-semibold text-slate-500">{item.category}</span>
                              <span className="text-slate-400">
                                {item.author} · {item.date}
                              </span>
                            </div>
                            <p className="mt-1 text-sm font-bold text-slate-900">{item.question}</p>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                            {item.answered ? (
                              <>
                                <span className="font-extrabold text-blue-700">[학원 답변] </span>
                                {item.answer}
                              </>
                            ) : (
                              '질문이 등록되었습니다. 빠른 상담을 원하시면 042-223-1171 또는 아래 무료 상담신청을 이용해 주세요.'
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'jobs' && (
              <div className="space-y-3">
                {JOB_LISTINGS.map((job) => (
                  <div
                    key={job.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-blue-200"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                        {job.region} · {job.type}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">마감: {job.deadline}</span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-slate-900">{job.title}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600">{job.company}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                        >
                          #{skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Quick Links Sidebar (Modernized from original external partner banners) */}
          <div className="min-w-0 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-extrabold text-slate-900">자격시험 · 취업 공식 사이트</h3>
              <p className="mt-1 text-xs text-slate-500">
                원서 접수, 시험 일정 확인, 내일배움카드 신청은 아래 공식 포털에서 진행하실 수 있습니다.
              </p>

              <div className="mt-4 space-y-2.5">
                {EXTERNAL_PARTNERS.map((partner) => (
                  <a
                    key={partner.name}
                    href={partner.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 transition-colors hover:border-blue-300 hover:bg-blue-50/60"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">{partner.name}</p>
                      <p className="text-xs text-slate-500">{partner.desc}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-bold ${TAG_TONE[selectedNotice.tagTone]}`}
                >
                  {selectedNotice.tag}
                </span>
                <span className="ml-2 text-xs text-slate-400">{selectedNotice.date}</span>
                <h3 className="mt-2.5 text-lg font-extrabold text-slate-900">
                  {selectedNotice.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="공지 닫기"
                onClick={() => setSelectedNotice(null)}
                className="cursor-pointer rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{selectedNotice.summary}</p>
            <ul className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
              {selectedNotice.details.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="cursor-pointer rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
