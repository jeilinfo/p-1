import { useMemo, useState } from 'react';
import { Calendar, Check, Clock, Search, Sparkles, Tag, Users, X } from 'lucide-react';
import { COURSE_CATEGORIES, COURSES, CourseCategory, CourseItem } from '../data/academyData';

interface CourseExplorerProps {
  selectedCourse: CourseItem | null;
  onSelectCourse: (course: CourseItem | null) => void;
  onApplyCourse: (courseTitle: string) => void;
}

const BADGE_STYLES: Record<CourseItem['badgeTone'], string> = {
  orange: 'bg-orange-50 text-orange-700 border-orange-200',
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

export function CourseExplorer({
  selectedCourse,
  onSelectCourse,
  onApplyCourse,
}: CourseExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [query, setQuery] = useState('');

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchCategory = activeCategory === 'all' || course.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.curriculum.some((c) => c.toLowerCase().includes(q));
      return matchCategory && matchQuery;
    });
  }, [activeCategory, query]);

  return (
    <section id="courses" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-blue-700 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              CURRICULUM
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              목표에 맞춘 체계적인 교육과정
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              국비지원 기초, 실무 과정부터 자격증, 취업까지, 원하는 분야를 선택해 상세 커리큘럼을 확인하세요.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="과정명 검색 (예: 파이썬, 컴활, AI)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-800 outline-none transition-colors focus:border-blue-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {COURSE_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Course Grid */}
        {filteredCourses.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-14 text-center">
            <p className="text-sm font-semibold text-slate-600">
              검색 조건에 맞는 과정이 없습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-3 cursor-pointer text-sm font-bold text-blue-700 hover:underline"
            >
              전체 과정 다시 보기
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold ${BADGE_STYLES[course.badgeTone]}`}
                    >
                      {course.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {course.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-extrabold leading-snug text-slate-900 group-hover:text-blue-700">
                    {course.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {course.summary}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                      <span className="font-medium">
                        {course.duration} · {course.schedule}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Tag className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <span className="font-semibold text-slate-800">{course.tuition}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{course.openDate}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="flex-1 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  >
                    상세 커리큘럼
                  </button>
                  <button
                    type="button"
                    onClick={() => onApplyCourse(course.shortTitle)}
                    className="flex-1 cursor-pointer rounded-xl bg-blue-700 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-800"
                  >
                    수강 상담하기
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => onSelectCourse(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${BADGE_STYLES[selectedCourse.badgeTone]}`}
                >
                  {selectedCourse.badge}
                </span>
                <h3
                  id="course-modal-title"
                  className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl"
                >
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="닫기"
                onClick={() => onSelectCourse(null)}
                className="cursor-pointer rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedCourse.summary}
            </p>

            {/* Key info box */}
            <div className="mt-5 grid gap-3 rounded-2xl bg-slate-50 p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="font-semibold text-slate-400">교육기간 및 시간</span>
                <p className="mt-0.5 font-bold text-slate-800">
                  {selectedCourse.duration} ({selectedCourse.schedule})
                </p>
              </div>
              <div>
                <span className="font-semibold text-slate-400">개강일정</span>
                <p className="mt-0.5 font-bold text-blue-700">{selectedCourse.openDate}</p>
              </div>
              <div>
                <span className="font-semibold text-slate-400">수강료 및 지원</span>
                <p className="mt-0.5 font-bold text-slate-800">{selectedCourse.tuition}</p>
              </div>
              <div>
                <span className="font-semibold text-slate-400">추천 수강대상</span>
                <p className="mt-0.5 flex items-center gap-1 font-bold text-slate-800">
                  <Users className="h-3.5 w-3.5 text-slate-500" />
                  {selectedCourse.targetAudience}
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 text-xs font-semibold text-blue-900">
              💡 {selectedCourse.fundingNote}
            </div>

            {/* Curriculum */}
            <div className="mt-6">
              <h4 className="text-sm font-extrabold text-slate-900">주요 교육 커리큘럼</h4>
              <ul className="mt-3 space-y-2">
                {selectedCourse.curriculum.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 text-sm text-slate-700"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-extrabold text-blue-700">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlights */}
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedCourse.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800"
                >
                  <Check className="h-3.5 w-3.5" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 flex gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setActiveAndClose(selectedCourse, onApplyCourse, onSelectCourse)}
                className="flex-1 cursor-pointer rounded-xl bg-blue-700 py-3 text-sm font-bold text-white shadow-md shadow-blue-700/20 hover:bg-blue-800"
              >
                이 과정으로 무료 상담 신청하기
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function setActiveAndClose(
  course: CourseItem,
  onApplyCourse: (title: string) => void,
  onClose: (course: CourseItem | null) => void,
) {
  onClose(null);
  onApplyCourse(course.shortTitle);
}
