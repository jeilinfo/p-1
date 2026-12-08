import { useState } from 'react';
import { Award, Building2, CheckCircle2, Sparkles } from 'lucide-react';
import { CourseItem } from './data/academyData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CourseExplorer } from './components/CourseExplorer';
import { NationalFundingSection } from './components/NationalFundingSection';
import { CommunityHub } from './components/CommunityHub';
import { ConsultAndLocation } from './components/ConsultAndLocation';
import { Footer } from './components/Footer';

export function App() {
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const [preselectedConsultCourse, setPreselectedConsultCourse] = useState<string | null>(null);

  const scrollToConsult = (courseTitle?: string) => {
    if (courseTitle) {
      setPreselectedConsultCourse(courseTitle);
    }
    const el = document.getElementById('consult');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onOpenConsult={() => scrollToConsult()} />

      <main>
        <HeroSection
          onSelectCourse={(course) => setSelectedCourse(course)}
          onOpenConsult={() => scrollToConsult()}
        />

        {/* Trust Metrics Strip */}
        <section aria-label="학원 핵심 강점" className="border-y border-slate-200 bg-white py-6">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              {
                icon: Building2,
                title: '대전 은행동 20년+ 전통',
                desc: '중앙로역 8번 출구 초역세권',
              },
              {
                icon: CheckCircle2,
                title: '기초부터 자격증까지',
                desc: '1개월 완성 · 전 과목 교재 무료',
              },
              {
                icon: Award,
                title: '내일배움카드, 산대특 국비지원',
                desc: '국민내일배움카드 최대 90~100%',
              },
              {
                icon: Sparkles,
                title: 'AI · 바이브코딩 · 데이터',
                desc: '최신 트렌드 실무 커리큘럼 완비',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900 sm:text-sm">{item.title}</p>
                    <p className="text-[11px] text-slate-500 sm:text-xs">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <CourseExplorer
          selectedCourse={selectedCourse}
          onSelectCourse={setSelectedCourse}
          onApplyCourse={(courseTitle) => scrollToConsult(courseTitle)}
        />

        <NationalFundingSection onOpenConsult={() => scrollToConsult()} />

        <CommunityHub />

        <ConsultAndLocation preselectedCourse={preselectedConsultCourse} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
