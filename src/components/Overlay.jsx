import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import HealthTierModal from './HealthTierModal'
import N8nModal from './N8nModal'
import TalonInsightModal from './TalonInsightModal'
import powerbiImg from '../assets/image/powerbi.png'
import awsImg from '../assets/image/aws.png'
import healthTierImg from '../assets/image/health-tier_grapic.png'
import n8nImg from '../assets/image/n8n.png'
import talonInsightImg from '../assets/image/og-image-en.png'


// 포트폴리오 데이터
const DATA = {
  name: '박욱현',
  tagline: '태양계를 탐험하는 풀스택 개발자',
  works: [
    {
      title: '코인지갑 출금 API 개발',
      desc: 'Crypto APIs 라이브러리를 이용한 개인 맞춤형 코인지갑 API 개발',
      period: '2024.5.21 ~ 2024.5.25',
      skills: ['Java', 'Spring'],
    },
    {
      title: '기상청API연동 Power BI 뷰개발',
      desc: '기상청 API를 연동하여 의뢰인이 Power BI으로 지역별 기후를 브리핑할 수 있게 개발 및 사용방법 안내',
      period: '2025.2.19',
      image: powerbiImg,
      skills: ['HTML', 'JavaScript', 'Power BI'],
    },
    {
      title: '한국콜마 PLANIT147 웹페이지 유지보수',
      desc: '상품등록 페이지, 관리자 페이지 > 상품관리 기능, 공지 팝업 설정 기능 등을 고객 요구에 맞춰 수정 및 개선',
      url: 'https://planit147.com/',
      period: '2024.6.4 ~ 2024.9.18',
      skills: ['Thymeleaf', 'JavaScript', 'Spring Boot', 'JPA', 'Querydsl'],
    },
    {
      title: '비케어 건강검진 서비스 관리자페이지 신규개발',
      desc: '검진예약목록 페이지, 검진예약신청서 페이지 등 기존 .asp 로 구축된 레거시 시스템을 Java와 Spring framework로 재개발',
      skills: ['Thymeleaf', 'Java', 'Spring', 'Mybatis'],
      period: '2024.06.22 ~ 2024.08.31 (일정 조율 불가로 참여 종료)',
    },
  ],
  projects: [
    {
      title: '헬스티어',
      frame: '풀스텍 시스템 구축 경험',
      desc: '한눈에 파악하는 식단·체중 관리 현황과 동기부여형 커뮤니티를 제공하는 다이어트 앱',
      image: healthTierImg,
      imageScale: 'scale-[1.7] origin-right translate-x-12',
      imageHover: 'group-hover:scale-[1.8]',
    },
    {
      title: 'n8n 개발 자동화 워크플로우',
      frame: '개발 생산성의 향상',
      desc: '아이디어만 적어 내면 자동으로 기획부터 디자인, mvp 완성까지 한 번에',
      image: n8nImg,
    },
    {
      title: 'TalonInsight',
      frame: '더 나은 제품 개발자로',
      desc: '스토어 등록정보와 리뷰를 분석하여 앱의 시장분석 보고서를 만들어내는 웹 서비스',
      image: talonInsightImg,
    },
  ],
  career: [
    {
      company: '로지스밸리',
      companyEn: 'LogisValley',
      role: '풀스택 개발',
      period: '2021.07 ~ 2022.11',
      duration: '1년 5개월',
      projects: [
        {
          name: 'OMS (주문관리 시스템) 유지보수',
          items: ['시스템 고도화', '주소 번역/정제 API를 통한 주소 정제 기능 개선'],
        },
        {
          name: 'TMS (배송배차 시스템) 신규 개발 및 유지보수',
          items: [
            '기사별 상차~배송완료 IP 추적 기능 개발',
            '데카르트 엔진을 통한 배송지 순서 최적화 기능 개발',
            '배송기사 간 주문이관 기능 개발',
          ],
        },
        {
          name: 'TMS모바일 (WebApp, Android/Kotlin) 개발 및 유지보수',
          subgroups: [
            {
              label: '기사앱',
              items: [
                '네이버 지도 API를 통한 실시간 위치 및 배송지 표시',
                '네비게이션앱 연동 (티맵, 카카오맵, 카카오네비)',
                '배송완료사진 앱 내부저장소에 자동 업로드 기능\n (기사 측에서 사진만 찍고 실수로 배송완료 처리 못한 경우를 위해)',
              ],
            },
            {
              label: '관리자앱',
              items: [
                'FCM을 통한 푸시알림 기능 개발',
                '배송차량 운행 관제 기능 개발',
                '고객사앱 단독 개발 (주문 인입·확정·취소 기능)',
              ],
            },
          ],
        },
        {
          name: 'WMS (창고관리 시스템) 신규 개발',
          items: [
            'Ext.js (Sencha)를 활용한 화면 개발',
            '작업지시 단위별 출고조회 화면 개발',
          ],
        },
        {
          name: '기타',
          items: [
            'Node.js를 활용한 외부 인터페이스 유지보수',
            '출력물 개발 및 관리 (Oz Report Designer, Oz Query Designer)',
          ],
        },
      ],
      skills: ['Java', 'Spring', 'Android', 'Kotlin', 'Naver Map API', 'FCM', 'Node.js', 'Ext.js', 'Oz Report'],
    },
    {
      company: '메가브릿지',
      companyEn: 'MegaBridge',
      role: '백엔드 및 앱 개발',
      period: '2023.08 ~ 2024.01',
      duration: '6개월',
      projects: [
        {
          name: '병원 연구기관 사이트 유지보수',
          items: ['게시판 수정 및 API 개발'],
        },
        {
          name: '원격진료 앱 유지보수',
          items: [
            'Ant Media Android SDK 모듈 연동 → 실시간 화상회의 기능 구현',
            'Suprema 지문인식기 모듈 연동 → 지문인식 로그인 기능 개발',
            '서버 API 연동',
          ],
        },
      ],
      skills: ['Thymeleaf', 'Spring Boot', 'JPA', 'Querydsl', 'PostgreSQL', 'Android'],
    },
    {
      company: '디지탈쉽',
      companyEn: 'Digital Ship',
      role: '풀스택 개발',
      period: '2024.05.15 ~ 2025.12.02',
      duration: '1년 7개월',
      projects: [
        {
          name: '군부대 행정업무 체계 시스템 개발 및 유지보수',
          items: [
            '게시판 개발',
            'ckEditor5로의 버전업 및 공통모듈 개발',
            '스케쥴러 개발을 통한 조직 및 사용자 정보 연동',
          ],
        },
        {
          name: '사내 인트라넷 홈페이지 유지보수',
          items: [
            '구글 캘린더 연동하여 공휴일 표시',
            '휴가관리, 주간업무보고 기능 개선',
            'Let\'s Encrypt SSL 적용',
            'DB 자동복구 워크플로우 구축',
          ],
        },
        {
          name: 'D.SmartExtractAI 신규개발 참여',
          items: ['OCR툴이 운영되는 홈페이지 개발'],
        },
      ],
      skills: ['Java', 'Spring', 'JSP', 'Oracle DB', 'Mybatis', 'ckEditor5', 'Flask', 'Python'],
    },
  ],
  education: [
    { icon: '🎓', title: '한국폴리텍Ⅳ대학 홍성캠퍼스 자동화시스템과 전공', sub: '2015.03 ~ 2020.02' },
    { icon: '🏆', title: '생산자동화 산업기사 취득', sub: '2019.08.16' },
    { icon: '💻', title: '에이콘 아카데미 강남 자바 서버 개발자 과정 수료', sub: '2020.10 ~ 2021.03' },
    { img: awsImg, title: 'AWS Cloud Practitioner Certification', sub: '~2027.08' },
  ],
}

export const Overlay = () => {
  const [showContact, setShowContact] = useState(false)
  const [showAbout, setShowAbout] = useState(false)
  const [imageModal, setImageModal] = useState(null)
  const [expandedCareers, setExpandedCareers] = useState(new Set())
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showHealthTier, setShowHealthTier] = useState(false)
  const [showN8n, setShowN8n] = useState(false)
  const [showTalonInsight, setShowTalonInsight] = useState(false)

  const toggleCareer = (i) => {
    setExpandedCareers(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', handler)
    return () => document.removeEventListener('fullscreenchange', handler)
  }, [])

  useEffect(() => {
    const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    if (isMobile) return

    const enter = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {})
      }
    }
    // 브라우저 정책상 사용자 인터랙션 없이는 fullscreen 불가 → click/keydown 첫 이벤트에 진입
    document.addEventListener('click', enter, { once: true })
    document.addEventListener('keydown', enter, { once: true })
    return () => {
      document.removeEventListener('click', enter)
      document.removeEventListener('keydown', enter)
    }
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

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
            <button
              onClick={() => setShowAbout(true)}
              className="px-6 md:px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-full text-sm font-semibold transition-all duration-300 tracking-wider"
            >
              자기소개
            </button>
            <button
              onClick={() => setShowContact(true)}
              className="px-6 md:px-8 py-3 border border-blue-600 hover:border-blue-400 rounded-full text-sm font-semibold transition-all duration-300 tracking-wider text-blue-400"
            >
              연락하기
            </button>
          </div>
          <p className="mt-16 text-xs text-gray-500 animate-bounce">↓ 스크롤하여 탐험하기</p>
        </div>
      </section>

      {/* ─── Section 2: Work (내행성) ─── */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-16">
        <div className="max-w-5xl backdrop-blur-sm bg-black/30 rounded-3xl p-6 md:p-12 border border-yellow-900/30">
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase mb-3">Scene 02 · 내행성 궤도</p>
          <h2 className="text-4xl md:text-5xl font-black mb-2">Work</h2>
          <p className="text-gray-400 mb-8">외주 경험</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DATA.works.map((w, i) => (
              <div
                key={i}
                className="border border-yellow-900/50 rounded-2xl p-5 hover:border-yellow-500/50 hover:bg-yellow-900/10 transition-all duration-300 group flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  {w.url ? (
                    <a
                      href={w.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-yellow-300 hover:text-yellow-100 underline underline-offset-2 transition-colors"
                    >
                      {w.title}
                    </a>
                  ) : (
                    <h3 className="font-bold text-yellow-300 group-hover:text-yellow-200">{w.title}</h3>
                  )}
                  {w.image && (
                    <button
                      onClick={() => setImageModal(w.image)}
                      className="shrink-0 px-2 py-0.5 text-xs border border-yellow-700/60 text-yellow-500 hover:border-yellow-400 hover:text-yellow-300 rounded-lg transition-colors"
                    >
                      이미지
                    </button>
                  )}
                </div>
                {w.period && <p className="text-xs text-yellow-700 font-mono">{w.period}</p>}
                <p className="text-sm text-gray-400 leading-relaxed">{w.desc}</p>
                {w.skills && (
                  <div className="flex flex-wrap gap-1">
                    {w.skills.map((s, j) => (
                      <span key={j} className="text-xs px-2 py-0.5 bg-yellow-900/30 border border-yellow-800/50 rounded-full text-yellow-400">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 3: Projects (목성) ─── */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 py-16">
        <div className="max-w-6xl w-full">
          <p className="text-orange-400 text-xs tracking-[0.3em] uppercase mb-3">Scene 03 · 목성 궤도</p>
          <h2 className="text-5xl font-black mb-2">Projects</h2>
          <p className="text-gray-400 mb-8">개인 프로젝트</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DATA.projects.map((p, i) => (
              <div
                key={i}
                onClick={() => {
                  if (p.title === '헬스티어') setShowHealthTier(true)
                  if (p.title === 'n8n 개발 자동화 워크플로우') setShowN8n(true)
                  if (p.title === 'TalonInsight') setShowTalonInsight(true)
                }}
                className="flex flex-col border border-orange-900/40 rounded-2xl overflow-hidden hover:border-orange-500/50 transition-all duration-300 cursor-pointer group bg-black/30"
              >
                <div className="w-full h-56 overflow-hidden bg-black/60">
                  <img
                    src={p.image}
                    alt={p.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ${p.imageScale ?? ''} ${p.imageHover ?? 'group-hover:scale-110'}`}
                  />
                </div>
                <div className="flex flex-col gap-3 p-6">
                  <p className="text-sm text-orange-400 font-semibold tracking-wide">"{p.frame}"</p>
                  <h3 className="font-black text-xl text-orange-300 group-hover:text-orange-200 leading-snug">{p.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 4: Career (토성) ─── */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 py-16">
        <div className="w-full max-w-7xl">
          <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-3">Scene 04 · 토성 고리</p>
          <h2 className="text-5xl font-black mb-2">Career</h2>
          <p className="text-gray-400 mb-10">경력 타임라인</p>
          <div className="flex flex-row">
            {DATA.career.map((c, i) => (
              <div key={i} className="flex-1">
                {/* 점 + 선 */}
                <div className="flex items-center mb-5">
                  <div className={`h-px flex-1 ${i === 0 ? 'opacity-0' : 'bg-amber-900/50'}`} />
                  <div className={`w-3 h-3 rounded-full shrink-0 transition-all duration-300 ${expandedCareers.has(i) ? 'bg-amber-300 scale-150' : 'bg-amber-600'}`} />
                  <div className={`h-px flex-1 ${i === DATA.career.length - 1 ? 'opacity-0' : 'bg-amber-900/50'}`} />
                </div>

                {/* 카드 */}
                <div
                  className="mx-3 border border-amber-900/40 rounded-2xl p-5 hover:border-amber-500/50 transition-all duration-300 cursor-pointer backdrop-blur-md bg-black/60"
                  onClick={() => toggleCareer(i)}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-black text-lg text-amber-300">{c.company}</h3>
                    <span className="text-amber-600 text-xs">{expandedCareers.has(i) ? '▲' : '▼'}</span>
                  </div>
                  <p className="text-sm text-amber-700 font-mono mb-1">{c.companyEn}</p>
                  <p className="text-sm text-amber-200 font-semibold mb-1">{c.role}</p>
                  <p className="text-sm text-amber-700 font-mono mb-3">
                    {c.period}{c.duration ? ` · ${c.duration}` : ''}
                  </p>

                  {/* 접힌 상태: 업무 이름 목록 */}
                  {!expandedCareers.has(i) && (
                    <ul className="space-y-1 mb-1">
                      {c.projects.map((p, j) => (
                        <li key={j} className="text-sm text-gray-500">· {p.name}</li>
                      ))}
                    </ul>
                  )}

                  {/* 펼친 상태: 상세내용 + 스킬 */}
                  {expandedCareers.has(i) && (
                    <div className="border-t border-amber-900/40 pt-4 space-y-4">
                      {c.projects.map((p, j) => (
                        <div key={j}>
                          <p className="text-sm font-semibold text-amber-200 mb-1">· {p.name}</p>
                          {p.items && (
                            <ul className="space-y-1 pl-3">
                              {p.items.map((item, k) => (
                                <li key={k} className="text-sm text-gray-400 leading-relaxed whitespace-pre-line">- {item}</li>
                              ))}
                            </ul>
                          )}
                          {p.subgroups && (
                            <div className="pl-3 space-y-2 mt-1">
                              {p.subgroups.map((sg, k) => (
                                <div key={k}>
                                  <p className="text-xs font-semibold text-amber-700 mb-1">[{sg.label}]</p>
                                  <ul className="space-y-1 pl-3">
                                    {sg.items.map((item, l) => (
                                      <li key={l} className="text-sm text-gray-400 leading-relaxed whitespace-pre-line">- {item}</li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                      <div className="flex flex-wrap gap-1 pt-3 border-t border-amber-900/40">
                        {c.skills.map((s, j) => (
                          <span key={j} className="text-xs px-2 py-0.5 bg-amber-900/30 border border-amber-800/50 rounded-full text-amber-400">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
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
                <div className="w-12 h-12 flex items-center justify-center shrink-0">
                  {e.img
                    ? <img src={e.img} alt={e.title} className="w-12 h-12 object-contain" />
                    : <span className="text-3xl">{e.icon}</span>
                  }
                </div>
                <div>
                  <h3 className="font-bold text-purple-200">{e.title}</h3>
                  <p className="text-sm text-gray-400">{e.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">우주 끝까지 봐주셔서 감사합니다.</p>
            <p className="text-blue-400 text-lg font-bold mt-2">ukdroidisgood@gmail.com</p>
          </div>
        </div>
      </section>
      {/* ─── HealthTier Modal ─── */}
      {showHealthTier && <HealthTierModal onClose={() => setShowHealthTier(false)} />}

      {/* ─── N8n Modal ─── */}
      {showN8n && <N8nModal onClose={() => setShowN8n(false)} />}

      {/* ─── TalonInsight Modal ─── */}
      {showTalonInsight && <TalonInsightModal onClose={() => setShowTalonInsight(false)} />}

      {/* ─── Image Modal ─── */}
      {imageModal && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setImageModal(null)}
        >
          <div className="relative max-w-3xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <img src={imageModal} alt="미리보기" className="w-full rounded-2xl shadow-2xl" />
            <button
              onClick={() => setImageModal(null)}
              className="absolute top-3 right-3 px-3 py-1 bg-black/60 hover:bg-black/80 border border-white/20 rounded-full text-xs text-white transition-colors"
            >
              닫기
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* ─── Fullscreen Button ─── */}
      {createPortal(
        <button
          onClick={toggleFullscreen}
          className="fixed top-4 right-4 z-50 w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-black/60 border border-white/20 hover:border-white/40 rounded-lg text-white/60 hover:text-white transition-all duration-300 backdrop-blur-sm"
          title={isFullscreen ? '전체화면 종료' : '전체화면'}
        >
          {isFullscreen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/>
              <path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8V5a2 2 0 0 1 2-2h3"/><path d="M21 8V5a2 2 0 0 1-2-2h-3"/>
              <path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M21 16v3a2 2 0 0 1-2 2h-3"/>
            </svg>
          )}
        </button>,
        document.body
      )}

      {/* ─── About Modal ─── */}
      {showAbout && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setShowAbout(false)}
        >
          <div
            className="bg-white/5 backdrop-blur-md border border-blue-600/50 rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl pointer-events-auto max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-blue-400 text-xs tracking-[0.3em] uppercase mb-6 opacity-80">✦ About Me</p>
            <div className="space-y-6 text-sm text-gray-300 leading-relaxed">

              <div>
                <h3 className="text-white font-bold text-base mb-2">기술적 성장과정: 백엔드에서 출발해 제품 전체를 만드는 개발자로</h3>
                <p>저의 기술적 성장은 Java와 Spring Boot 기반의 백엔드 개발에서 시작되었습니다. 로지스밸리에서 물류 시스템(OMS, TMS)을 개발하며 주문 관리부터 배송 배차, 기사용 모바일 앱까지 풀스택으로 담당했습니다. MyBatis를 주로 사용하던 환경에서는 복잡한 SQL 쿼리를 직접 다루며 데이터베이스에 대한 이해를 높였고, 주소 정제 API 고도화로 해외 주문 배송 오류를 줄이고, 배송기사 IP 추적 기능을 구현해 배송사 부정행위를 방지하며 비용을 절감하는 등 비즈니스에 실질적으로 기여하는 개발을 해왔습니다. 디지탈쉽에서 JPA와 QueryDSL을 사용할 때는 이중 쿼리가 실행되지 않도록 엔티티 간 연관관계를 최적화하는 과정에 몰입했습니다. 외부 네트워크가 차단된 군부대 폐쇄망 환경에서 Java Spring 기반 시스템의 서버 구축 전 과정을 주도하고 운영하며, 온프레미스 환경에서의 운영 경험도 쌓았습니다.</p>
                <p className="mt-3">한편, 전 항상 앱과 같은 완성된 형태의 제품을 만드는데 관심이 있었습니다. 그래서 다이어트 앱 헬스티어를 1인으로 기획부터 개발, 배포, 운영까지 도전했습니다. Flutter를 채택한 이유는 명확했습니다. 리소스가 한정된 1인 개발 환경에서 양대 플랫폼에 동시 배포할 수 있고, 자체 VM에서 네이티브 기계어로 직접 구동되어 높은 성능을 보장하기 때문이었습니다. 코드의 가독성과 상태 관리의 효율성을 위해 Riverpod을 도입하고, go_router로 딥링크 및 URL 기반 페이지 라우팅을 적용하는 등 유지보수가 용이한 구조를 직접 설계했습니다. 백엔드는 Spring Boot로 API 서버를 구축했고, 인프라는 GCP에서 프록시 서버와 애플리케이션 서버를 분리한 이중 인스턴스 구조를 설계했습니다. 파일 업로드 시에는 서버에서 인증키만 발급하고 클라이언트에서 S3로 직접 업로드하게 하여 서버 부하를 줄였으며, 민감한 체성분·식단 데이터는 로컬 DB에만 보관하고 기기 변경 시 Redis 임시 업로드 후 24시간 내 폐기하는 방식으로 보안과 편의성의 균형을 잡았습니다. 9개월에 걸쳐 코드 에이전트의 도움 없이 개발하고 앱스토어와 플레이스토어 양대 마켓에 배포를 완료했습니다.</p>
                <p className="mt-3">이어서 시장조사 서비스 TalonInsight를 개발하며 수익을 목표로 한 글로벌 서비스 운영도 경험했습니다. PayPal과 Paddle 결제 API를 연동하고, 설계 단계부터 사용자 경험 수집용 DB 테이블과 Google Analytics를 연동해 사용자가 어디서 멈추고 어떤 기능을 자주 쓰는지 분석할 수 있는 구조를 만들었습니다. 이 과정에서 기능을 만드는 것보다 사용자 데이터를 어떻게 대하느냐가 서비스의 성패를 가른다는 것을 배웠습니다. 대학 시절 만든 폴리텍 학식 앱이 3년간 MAU 300명 이상을 기록하며 실행의 가치를 알려줬다면, 헬스티어와 TalonInsight는 서비스를 만드는 것과 운영하는 것은 완전히 다른 영역이라는 현실을 가르쳐준 프로젝트였습니다.</p>
              </div>

              <div className="border-t border-blue-900/40 pt-6">
                <h3 className="text-white font-bold text-base mb-2">핵심역량: 끝까지 추적하는 집요함과 사용자 중심의 문제 해결</h3>
                <p>저의 핵심역량은 두 가지로 요약됩니다. 첫째, 복잡한 데이터 흐름을 끝까지 추적하는 집요함입니다. 물류와 의료 도메인처럼 테이블 간 연관관계가 방대하고 복잡한 시스템을 다루면서, 데이터 흐름을 피로해하지 않고 끝까지 파악하는 태도를 체화했습니다. 로지스밸리에서 배송 기사들이 사진을 찍고도 완료 처리를 잊어 데이터가 유실되는 문제를 발견했을 때, 주의를 주는 대신 앱 내부 임시 저장소를 활용한 백업 기능을 제안해 근본적으로 해결한 것이 대표적인 사례입니다. 문제의 원인을 사람의 실수로 돌리지 않고, 시스템으로 해결하는 것이 저의 접근 방식입니다.</p>
                <p className="mt-3">둘째, 데이터 기반의 의사결정 태도입니다. 헬스티어 출시 직후 《진화된 마케팅: 그로스 해킹》을 탐독하며 배운 것은, 부정적 피드백이든 긍정적 피드백이든 그것은 감정이 아니라 객관적 데이터라는 관점이었습니다. 출시 후 길거리에서 테스터 5명을 직접 모집해 인터뷰하고 피드백을 앱 업데이트에 반영한 경험, TalonInsight에서 설계 단계부터 데이터 수집 구조를 설계한 경험은, 어떤 서비스를 만들더라도 감이 아닌 근거로 의사결정하는 습관으로 이어지고 있습니다. 또한 디지탈쉽에서 누군가의 실수로 초기화된 사내 네트워크를 밤을 새워 복구했던 경험처럼, 자신의 업무 범위가 아니더라도 서비스와 연관된 문제라면 끝까지 책임지는 태도를 가지고 있습니다.</p>
              </div>

              <div className="border-t border-blue-900/40 pt-6">
                <h3 className="text-white font-bold text-base mb-2">관심사: 생산성을 극대화하는 기술에 대한 탐구</h3>
                <p>저는 "같은 시간에 더 좋은 결과를 만드는 방법"에 대한 탐구를 멈추지 않는 개발자입니다. 과거 9개월 동안 전통적인 방식으로 앱을 개발하며 느꼈던 한계가 이 관심의 출발점이었습니다.</p>
                <p className="mt-3">현재 n8n 기반의 워크플로우 자동화 파이프라인을 구축하여 반복적인 업무를 자동화하는 실험을 진행하고 있습니다. 또한 Code Agent를 활용한 개발 생산성 증대 방안도 꾸준히 탐구하고 있습니다. 단순히 AI 도구를 맹목적으로 사용하는 것이 아니라, 그 원리를 이해하고 적절히 활용하기 위해 RAG(Retrieval-Augmented Generation) 파이프라인을 직접 구축하는 학습을 병행하고 있습니다. Python 환경에서 텍스트 데이터를 임베딩하고 ChromaDB에 벡터로 저장한 뒤, Ollama를 활용한 로컬 LLM과 연동하여 질의응답 시스템을 만드는 과정을 학습했습니다. 나아가 Neo4j 그래프 데이터베이스를 활용해 데이터 간의 관계를 시각화하고 PageRank나 Louvain 커뮤니티 탐지 같은 GDS 알고리즘을 적용해 보는 학습도 진행했습니다. 아직은 기본 중의 기본만 알게 되었지만 올해 데이터 아키텍처 준전문가(DAsP) 와 내년에는 DAP(전문가) 자격증 취득을 목표하고 있습니다.</p>
                <p className="mt-3">이러한 탐구의 궁극적인 목표는 AI 도구를 단순히 의존하는 개발자가 아니라, 도구를 이해하고 지휘하여 비즈니스 가치를 창출하는 빌더가 되는 것입니다. 이 과정에서 얻은 지식과 노하우는 팀 가이드라인 안에서 적극적으로 공유하여, 동료들과 함께 팀 전체의 생산성을 높이는 데 기여하겠습니다.</p>
              </div>

              <div className="border-t border-blue-900/40 pt-6">
                <h3 className="text-white font-bold text-base mb-2">성격의 장점</h3>
                <p>제 성격의 장점은 높은 사교성입니다. 저는 대부분의 사람들과 친하게 지낼 수 있습니다. 먼저 말을 걸며 다가가는 것도 어려워하지 않고 여러 대화로 친분을 쌓는 것도 능히 해냅니다. 이러한 저의 장점은 업무에서도 긍정적으로 작용하곤 했습니다. 팀의 기술적인 역량도 중요하지만, 서로 친밀하고 온화한 팀 내 분위기는 팀의 화합을 높이고 즐겁고 친화적인 근무환경을 조성하여 장기적으로 근무하는 데 도움이 됩니다. 항상 대화를 시도하고 새로운 구성원 또는 잘 어울리지 못하는 구성원의 융화를 돕는 역할을 자처해왔습니다. 그로 인해 전 직장에서도 제가 들어온 이후로 사원들 간 소통이 많아졌다고 피드백을 받았습니다.</p>
              </div>
            </div>

            <button
              onClick={() => setShowAbout(false)}
              className="mt-8 px-8 py-2.5 border border-gray-600 hover:border-blue-400 rounded-full text-sm text-gray-400 hover:text-blue-400 transition-all duration-300"
            >
              닫기
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* ─── Contact Modal ─── */}
      {showContact && createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div
            className="bg-white/5 backdrop-blur-md border border-blue-600/50 rounded-3xl p-10 max-w-sm w-full mx-4 text-center shadow-2xl pointer-events-auto"
          >
            <p className="text-blue-400 text-xs tracking-[0.3em] uppercase mb-6 opacity-80">✦ Contact</p>
            <div className="space-y-5">
              <div className="flex items-center gap-3 bg-blue-900/20 border border-blue-800/40 rounded-2xl px-5 py-4">
                <span className="text-blue-400 text-lg">📨</span>
                <div className="text-left">
                  <p className="text-xs text-gray-400 mb-1">Email</p>
                  <a
                    href="mailto:ukdroidisgood@gmail.com"
                    className="text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                  >
                    ukdroidisgood@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-blue-900/20 border border-blue-800/40 rounded-2xl px-5 py-4">
                <span className="text-blue-400 text-lg">⌥</span>
                <div className="text-left">
                  <p className="text-xs text-gray-400 mb-1">GitHub</p>
                  <a
                    href="https://github.com/dkdkdkdk555"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                  >
                    github.com/dkdkdkdk555
                  </a>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowContact(false)}
              className="mt-8 px-8 py-2.5 border border-gray-600 hover:border-blue-400 rounded-full text-sm text-gray-400 hover:text-blue-400 transition-all duration-300"
            >
              닫기
            </button>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
