// 포트폴리오 데이터
const DATA = {
  name: '박우현',
  tagline: '태양계를 탐험하는 풀스택 개발자',
  works: [
    { title: '앱 개발 외주 (UI/UX)', desc: 'React Native 기반 모바일 앱 UI/UX 설계 및 구현' },
    { title: '웹 자동화 봇 제작', desc: 'Python + Selenium 활용 데이터 수집 및 자동화 시스템' },
    { title: 'AI 챗봇 연동 서비스', desc: 'OpenAI API를 활용한 고객 응대 챗봇 구축' },
    { title: '쇼핑몰 풀스택 개발', desc: 'Next.js + Node.js + PostgreSQL 기반 이커머스 플랫폼' },
  ],
  projects: [
    {
      title: '개인 금융 관리 대시보드',
      stack: 'React · Chart.js · Firebase',
      desc: '수입/지출 분석, 목표 저축 추적, 시각화 대시보드',
    },
    {
      title: 'AI 기반 실시간 채팅 서비스',
      stack: 'Next.js · Socket.io · GPT-4',
      desc: 'AI 어시스턴트와 실시간으로 대화하는 채팅 플랫폼',
    },
    {
      title: '코드 리뷰 자동화 도구',
      stack: 'Python · GitHub Actions · Claude API',
      desc: 'PR 생성 시 AI가 코드를 자동 리뷰하는 CI/CD 파이프라인',
    },
  ],
  career: [
    { period: '2023 — 현재', role: '시니어 프론트엔드 개발자', company: 'OO 테크', desc: 'React 기반 SaaS 제품 개발 리드' },
    { period: '2021 — 2022', role: '리드 개발자', company: 'XX 스타트업', desc: '팀 빌딩 및 MVP 제품 0 → 1 개발' },
    { period: '2019 — 2020', role: '풀스택 개발자', company: 'YY 에이전시', desc: '다수의 기업 웹사이트 및 앱 개발' },
  ],
  education: [
    { icon: '🎓', title: 'OO대학교 컴퓨터공학과', sub: '2015 — 2019 졸업' },
    { icon: '🏆', title: '정보처리기사', sub: '자격 취득' },
    { icon: '📜', title: 'AWS Certified Developer', sub: 'Associate 취득' },
  ],
}

export const Overlay = () => {
  return (
    <div className="w-screen font-sans text-white select-none">

      {/* ─── Section 1: Intro (지구) ─── */}
      <section
        className="h-screen flex flex-col justify-center items-start px-8 md:px-16"
        style={{ background: 'transparent' }}
      >
        <div className="max-w-2xl">
          <p className="text-blue-400 text-xs md:text-sm tracking-[0.3em] uppercase mb-4 opacity-80">
            ✦ 지구 궤도에서
          </p>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            안녕하세요,<br />
            <span className="text-blue-400">{DATA.name}</span>입니다.
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 mb-10 leading-relaxed">
            {DATA.tagline}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#"
              className="px-6 md:px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-full text-sm font-semibold transition-all duration-300 tracking-wider"
            >
              포트폴리오 보기
            </a>
            <a
              href="#"
              className="px-6 md:px-8 py-3 border border-blue-600 hover:border-blue-400 rounded-full text-sm font-semibold transition-all duration-300 tracking-wider text-blue-400"
            >
              연락하기
            </a>
          </div>
          <p className="mt-16 text-xs text-gray-500 animate-bounce">↓ 스크롤하여 탐험하기</p>
        </div>
      </section>

      {/* ─── Section 2: Work (내행성) ─── */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-16">
        <div className="max-w-3xl backdrop-blur-sm bg-black/30 rounded-3xl p-6 md:p-10 border border-yellow-900/30">
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase mb-3">Scene 02 · 내행성 궤도</p>
          <h2 className="text-4xl md:text-5xl font-black mb-2">Work</h2>
          <p className="text-gray-400 mb-8">외주 경험</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DATA.works.map((w, i) => (
              <div
                key={i}
                className="border border-yellow-900/50 rounded-2xl p-5 hover:border-yellow-500/50 hover:bg-yellow-900/10 transition-all duration-300 cursor-pointer group"
              >
                <h3 className="font-bold text-yellow-300 group-hover:text-yellow-200 mb-2">{w.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 3: Projects (목성) ─── */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-16">
        <div className="max-w-3xl">
          <p className="text-orange-400 text-xs tracking-[0.3em] uppercase mb-3">Scene 03 · 목성 궤도</p>
          <h2 className="text-5xl font-black mb-2">Projects</h2>
          <p className="text-gray-400 mb-8">개인 프로젝트</p>
          <div className="space-y-4">
            {DATA.projects.map((p, i) => (
              <div
                key={i}
                className="flex items-start gap-6 border border-orange-900/40 rounded-2xl p-6 hover:border-orange-500/50 hover:bg-orange-900/10 transition-all duration-300 cursor-pointer group"
              >
                <span className="text-4xl font-black text-orange-900 group-hover:text-orange-700 transition-colors">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-bold text-orange-300 group-hover:text-orange-200 mb-1">{p.title}</h3>
                  <p className="text-xs text-orange-600 mb-2 font-mono">{p.stack}</p>
                  <p className="text-sm text-gray-400">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 4: Career (토성) ─── */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-16">
        <div className="max-w-2xl backdrop-blur-sm bg-black/30 rounded-3xl p-6 md:p-10 border border-amber-900/30">
          <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-3">Scene 04 · 토성 고리</p>
          <h2 className="text-5xl font-black mb-2">Career</h2>
          <p className="text-gray-400 mb-10">경력 타임라인</p>
          <div className="relative">
            <div className="absolute left-0 top-2 bottom-2 w-px bg-amber-900/50" />
            <div className="space-y-8 pl-8">
              {DATA.career.map((c, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -left-8 top-1 w-2 h-2 rounded-full bg-amber-400 group-hover:scale-150 transition-transform" />
                  <p className="text-amber-600 text-xs font-mono mb-1">{c.period}</p>
                  <h3 className="font-bold text-amber-200">{c.role}</h3>
                  <p className="text-sm text-gray-400">{c.company} · {c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 5: Education & License (성운) ─── */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-16">
        <div className="max-w-2xl">
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-3">Scene 05 · 심우주 성운</p>
          <h2 className="text-5xl font-black mb-2">Education & License</h2>
          <p className="text-gray-400 mb-10">학력 및 자격증</p>
          <div className="space-y-5">
            {DATA.education.map((e, i) => (
              <div
                key={i}
                className="flex items-center gap-6 border border-purple-900/40 rounded-2xl px-7 py-5 hover:border-purple-500/50 hover:bg-purple-900/10 transition-all duration-300"
              >
                <span className="text-3xl">{e.icon}</span>
                <div>
                  <h3 className="font-bold text-purple-200">{e.title}</h3>
                  <p className="text-sm text-gray-400">{e.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">우주의 끝까지 함께 나아갈 동료를 찾습니다.</p>
            <p className="text-blue-400 text-lg font-bold mt-2">contact@portfolio.dev</p>
          </div>
        </div>
      </section>
    </div>
  )
}
