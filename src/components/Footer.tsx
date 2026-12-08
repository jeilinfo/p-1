import { ACADEMY_INFO } from '../data/academyData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="text-lg font-extrabold text-white">{ACADEMY_INFO.name}</p>
            <p className="mt-1 text-xs text-slate-400">
              {ACADEMY_INFO.slogan} · {ACADEMY_INFO.landmark}
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-semibold text-slate-300">
            <a href="#courses" className="hover:text-white">
              교육과정
            </a>
            <a href="#funding" className="hover:text-white">
              국비지원 안내
            </a>
            <a href="#community" className="hover:text-white">
              공지 · Q&A · 채용
            </a>
            <a href="#consult" className="hover:text-white">
              무료 상담신청
            </a>
            <a href="#location" className="hover:text-white">
              오시는 길
            </a>
          </div>
        </div>

        <div className="mt-8 space-y-1.5 border-t border-slate-800 pt-6 text-xs leading-relaxed text-slate-400">
          <p>
            상호: {ACADEMY_INFO.name} | 대표자: {ACADEMY_INFO.ceo} | 학원설립·운영등록증:{' '}
            {ACADEMY_INFO.regNumber} | 사업자등록번호: {ACADEMY_INFO.bizNumber}
          </p>
          <p>
            주소: {ACADEMY_INFO.roadAddress} (지번: {ACADEMY_INFO.jibunAddress}) | 전화:{' '}
            {ACADEMY_INFO.phone} | FAX: {ACADEMY_INFO.fax}
          </p>
          <p className="pt-2 text-slate-500">
            Copyright © {new Date().getFullYear()} {ACADEMY_INFO.name} (jeilinfo.com). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
