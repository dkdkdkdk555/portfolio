import { useState } from 'react'
import { createPortal } from 'react-dom'
const talonInsightVideo = 'https://pub-d87b22b1640545f3b637c769879c11a3.r2.dev/taloninsightvideo.mov'

const TOC = ['1. 프로젝트 개요', '2. 아키텍처', '3. 설계 결정과 그 이유', '4. 깨달은 점']

const LINKS = [
  { label: 'Web', url: 'https://taloninsight.com', type: 'web' },
  { label: 'GitHub-Frontend', url: 'https://github.com/dkdkdkdk555/analyze_frontend', type: 'github' },
  { label: 'GitHub-Backend', url: 'https://github.com/dkdkdkdk555/analyze_backend', type: 'github' },
]

// ─── Sections ────────────────────────────────────────────────────────────────

const Section1 = () => (
  <div className="space-y-10">
    {/* 링크 */}
    <div className="flex flex-wrap gap-3">
      {LINKS.map((link, i) => (
        <a
          key={i}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 border border-orange-700/50 rounded-full text-base text-orange-300 hover:bg-orange-900/20 hover:border-orange-500 transition-all duration-200"
        >
          {link.type === 'github' ? (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          )}
          <span>{link.label}</span>
        </a>
      ))}
    </div>

    {/* 서비스 소개 영상 */}
    <div className="w-full rounded-xl overflow-hidden bg-gray-900/50">
      <video src={talonInsightVideo} controls className="w-full h-auto rounded-xl" />
    </div>

    {/* 개요 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-4">서비스 소개</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        바이브코딩 시대에 맞춰 1인 개발자, 창업가, 바이브코더가 경쟁 앱을 조사할 때 겪는 번거로움을 없애기 위해 만든 AI 기반 시장 분석 플랫폼이다.
        앱스토어/플레이스토어 URL을 입력하면 AI가 등록 정보와 리뷰를 분석하여
        시장 정의, 핵심 가치, 미해결 문제, 전략 제안까지 자동으로 리포트를 생성한다.
      </p>
    </div>

    {/* 배경 및 가설 검증 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-3">배경 및 가설 검증</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        헬스티어 때의 배움으로 시장조사를 중요시 여기게 되었다. 수십 개의 앱을 분석하는 번거로움을 해결하고자
        직접 '바이브 코딩'으로 MVP를 구축했고, 여러 카카오톡 오픈 톡방과 일부 커뮤니티에 공유하여 피드백을 받았다.
        "퀄리티만 있으면 돈 주고도 쓸 듯", "신기하다"는 반응과 직접 수익화 방법까지 조언해주는 분들도 계셨다.
        방문 IP 200여 건 중 정식 런칭 알림 이메일 등록률이 5.6%, 2회 이상 접속 사용률이 4.23%였고,
        이메일 등록 사용자군과 재접속 사용자군의 교집합이 예상 구매 전환율이라 생각해(희망 회로 가동)
        랜딩 페이지 노출 1회당 가치를 33~55원이라고 억측까지 했다. 나름 데이터를 통한 검증이라 생각했고,
        용돈벌이로 해볼 만 하다 생각하여 2주간의 개발 끝에 정식 출시하게 되었다.
      </p>
    </div>

    {/* 시장의 냉정한 피드백 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-3">시장의 냉정한 피드백</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        사실 AI Wrapper 라는 한계를 잘 알고 있었다. 기술적인 해자도 없으니 이 기능들이 'LLM 채팅창에서 
        프롬프트만 가다듬으면 되는걸 모르는' 사용자들에게만 팔릴것이라고 생각했었으나 큰 착각이었다. 2주사이 
        LLM의 성능이 더 확장됐다는걸 더 많은 사람들이 알게된 눈치였고, '그저 행동없이 조언만 하는' 리포트에는 지갑을 
        열지 않았다. 또 정식버전의 랜딩페이지-핵심기능 사용률과 회원가입률은 MVP의 지표보다 더 떨어졌다. 
      </p>
    </div>

    {/* 향후 계획 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-3">향후 계획</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        수집된 사용자 데이터를 기반으로 '첫 방문 대비 핵심 기능 사용률'을 현재 40%에서 MVP 수준인 70%까지
        회복시키는 것을 1차 목표로 삼고 있다. 이후에는 회원가입률을 올리는 데 집중할 계획이다.
      </p>
    </div>

    {/* 주요 기능 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-4">주요 기능</h3>
      <div className="space-y-4">
        {[
          {
            title: '단일 앱 분석',
            items: [
              'TAM/SAM 시장 정의',
              '핵심 가치 제안 및 핵심 기능 식별',
              '미해결 문제 추출 (최근 리뷰 기반)',
              '평점 분포 분석 및 별점별 리뷰 분석',
              '전략 제안',
            ],
          },
          {
            title: '그룹 분석',
            items: [
              '여러 경쟁 앱을 한 번에 일괄 분석',
              'SSE 스트리밍으로 진행 상황 실시간 표시',
              '앱별 분석 완료 순서대로 결과 노출',
            ],
          },
          {
            title: '사용자 시스템',
            items: [
              'Google OAuth 로그인',
              '게스트 3회 무료 분석 (IP 해시 기반)',
              '크레딧 기반 유료 분석 (4단계 요금제)',
              'PayPal & Paddle 결제 통합',
            ],
          },
        ].map(({ title, items }) => (
          <div key={title} className="border border-orange-900/30 rounded-xl p-5">
            <p className="text-base font-bold text-gray-200 mb-3">{title}</p>
            <ul className="space-y-1.5">
              {items.map((item, i) => (
                <li key={i} className="text-base text-gray-400 flex items-start gap-2">
                  <span className="text-orange-500 mt-0.5 shrink-0">-</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    {/* 제작 도구 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-3">제작</h3>
      <div className="flex flex-wrap gap-2 mb-10">
        {['Claude Code', 'TaskMaster', 'Stitch'].map(tool => (
          <span key={tool} className="text-base px-3 py-1 bg-orange-900/20 border border-orange-700/40 rounded-full text-orange-300">
            {tool}
          </span>
        ))}
      </div>
    </div>

    {/* 기술 스택 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-4">기술 스택</h3>
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Frontend', value: 'HTML / CSS / JavaScript' },
          { label: 'Backend', value: 'TypeScript · Cloudflare Workers' },
          { label: 'Database', value: 'Cloudflare D1 (SQLite) · KV' },
          { label: 'Hosting', value: 'Cloudflare Pages' },
          { label: 'AI Engine', value: 'xAI Grok API' },
          { label: 'Auth', value: 'Google OAuth 2.0 · JWT' },
          { label: 'Payment', value: 'PayPal · Paddle' },
          { label: 'i18n', value: '한국어 · English' },
        ].map(({ label, value }) => (
          <div key={label} className="bg-gray-900/50 rounded-xl px-4 py-3">
            <p className="text-xs text-orange-500 mb-1">{label}</p>
            <p className="text-base text-gray-300">{value}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const Section2 = () => (
  <div className="space-y-10">

    {/* Cloudflare 풀스택 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-4">Cloudflare 풀스택 아키텍처</h3>
      <p className="text-base text-gray-400 leading-relaxed mb-4">
        글로벌 엣지 배포, 서버 관리 불필요, 통합 에코시스템을 이유로 Cloudflare 스택을 선택.
        프론트엔드부터 DB까지 단일 플랫폼에서 운영된다.
      </p>
      <div className="space-y-2">
        {[
          { service: 'Workers', desc: '백엔드 API (TypeScript 서버리스 함수 · 25개 엔드포인트)' },
          { service: 'Pages', desc: '프론트엔드 호스팅 (정적 HTML/CSS/JS · 자동 배포)' },
          { service: 'D1', desc: '관계형 DB (SQLite 기반 · 사용자/분석 데이터 영구 저장)' },
          { service: 'KV', desc: '고속 스토어 (Rate Limiting · 분석 캐시 · 엣지 위치)' },
        ].map(({ service, desc }) => (
          <div key={service} className="flex items-start gap-4 border border-orange-900/20 rounded-xl px-5 py-3">
            <span className="text-orange-400 font-bold text-base shrink-0 w-20">{service}</span>
            <span className="text-base text-gray-400">{desc}</span>
          </div>
        ))}
      </div>
    </div>

    {/* 분석 워크플로우 */}
    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-4">분석 워크플로우</h3>
      <div className="space-y-2">
        {[
          '① 사용자 요청 (앱스토어 / 플레이스토어 URL 입력)',
          '② D1 캐시 확인 → 7일 이내 결과 존재 시 즉시 반환',
          '③ App Store · Play Store 스크래핑 (메타 정보 + 리뷰 병렬 수집)',
          '④ Grok AI 분석 (Reasoning 모델 → 타임아웃 시 일반 모델로 폴백)',
          '⑤ 권한 검증 (로그인 사용자: 크레딧 차감 / 게스트: 3회 한계 확인)',
          '⑥ D1 저장 후 JSON 반환',
        ].map((step, i) => (
          <div key={i} className="text-base text-gray-400 bg-gray-900/40 rounded-lg px-4 py-2.5">
            {step}
          </div>
        ))}
      </div>
    </div>
  </div>
)

const Section3 = () => (
  <div className="space-y-12">

    {/* Grok AI + 프롬프트 엔지니어링 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-2">Grok AI 활용과 프롬프트 엔지니어링</h3>
      <p className="text-base text-gray-400 leading-relaxed mb-4">
        분석 품질을 높이기 위해 단순 LLM 호출에 그치지 않고 여러 장치를 추가했다.
      </p>
      <div className="space-y-4">
        <div className="py-2">
          <p className="text-base font-semibold text-gray-200 mb-1">Reasoning 모델 + 폴백 전략</p>
          <p className="text-base text-gray-400 mb-1">
            복잡한 시장 분석에 Grok Reasoning 모델을 1순위로 사용한다. 단, Workers의 실행 시간은 30초로 제한되어 있어
            Reasoning 모델이 25초를 초과하면 자동으로 일반 모델로 폴백하여 안정성을 확보했다.
          </p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-200 mb-1">평점 분포 자동 보정</p>
          <p className="text-base text-gray-400">
            수집된 리뷰 샘플은 특정 별점에 편향될 수 있다. 공식 평균 평점을 기준으로 분포를 재조정하도록
            프롬프트에 명시하여 실제 사용자 분포에 더 가까운 결과를 도출한다.
          </p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-200 mb-1">미해결 문제 지능형 검증</p>
          <p className="text-base text-gray-400">
            오래된 불만이 최근 업데이트로 해결되었을 수 있다. 프롬프트에서 최근 3~6개월 리뷰를 우선 참조하고,
            "해결됨"으로 언급된 문제는 미해결 목록에서 제외하도록 지시한다.
          </p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-200 mb-1">다국어 프롬프트 최적화</p>
          <p className="text-base text-gray-400">
            한국어/영어 분석 결과의 품질 차이를 줄이기 위해 언어별로 독립적인 프롬프트 템플릿을 운영한다.
            번역이 아닌 각 언어에 맞춰 직접 작성된 프롬프트다.
          </p>
        </div>
      </div>
    </div>

    {/* SSE 그룹 분석 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-2">SSE 스트리밍 그룹 분석</h3>
      <p className="text-base text-gray-400 leading-relaxed mb-4">
        SSE(Server-Sent Events)는 서버가 클라이언트에게 일방적으로 데이터를 밀어주는 기술이다.
        그룹 분석에서는 각 앱을 <span className="text-orange-300 font-semibold">순차가 아닌 병렬로 동시에 처리</span>하면서,
        완료된 앱부터 즉시 결과를 전송한다. 5개 앱을 분석해도 총 소요 시간은
        '가장 오래 걸리는 앱 1개'의 시간에 수렴한다.
      </p>
      <div className="space-y-3 mb-4">
        <div>
          <p className="text-base font-semibold text-gray-300 mb-1">일반 HTTP 방식이라면</p>
          <div className="bg-gray-900 border border-gray-700/50 rounded-xl px-4 py-3 font-mono text-sm text-gray-400">
            사용자 요청 → [5개 모두 처리 완료될 때까지 대기...] → 한 번에 응답
          </div>
          <p className="text-base text-gray-500 mt-2">앱 하나당 수 초씩 걸리면 사용자는 흰 화면만 보고 있어야 한다.</p>
        </div>
        <div>
          <p className="text-base font-semibold text-gray-300 mb-1">SSE로 해결</p>
          <div className="bg-gray-900 border border-gray-700/50 rounded-xl px-4 py-3 font-mono text-sm text-gray-400 space-y-0.5">
            <p>사용자 요청</p>
            <p>&nbsp;&nbsp;→ 앱1 완료 → 즉시 결과 전송 <span className="text-orange-400">(app_done)</span></p>
            <p>&nbsp;&nbsp;→ 앱3 완료 → 즉시 결과 전송 <span className="text-orange-400">(app_done)</span></p>
            <p>&nbsp;&nbsp;→ 앱2 완료 → 즉시 결과 전송 <span className="text-orange-400">(app_done)</span></p>
            <p>&nbsp;&nbsp;→ 전체 완료 → 종료 신호 &nbsp;&nbsp;&nbsp;<span className="text-orange-400">(group_done)</span></p>
          </div>
          <p className="text-base text-gray-500 mt-2">끝나는 순서대로 바로바로 화면에 표시되니 체감 대기 시간이 줄어든다.</p>
        </div>
      </div>
    </div>

    {/* 캐싱 전략 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-2">7일 분석 캐시</h3>
      <p className="text-base text-gray-400 leading-relaxed">
        동일 앱에 대한 중복 분석 요청 시 Grok API 호출 없이 D1에 캐시된 결과를 반환한다.
        TTL은 7일로 설정해 스토어 데이터 변화를 반영하면서 API 비용을 절감한다.
        그룹 분석에서도 이미 캐시된 앱은 건너뛰어 크레딧 소모를 최소화했다.
      </p>
    </div>

    {/* 보안 설계 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-2">보안 설계</h3>
      <div className="space-y-4">
        {[
          {
            title: 'IP 해싱',
            desc: '게스트 사용자 식별에 IP를 사용하지만 원본 IP를 저장하지 않는다. SHA-256 + Salt 해시값만 D1에 저장하여 개인정보를 보호한다.',
          },
          {
            title: 'Rate Limiting (KV)',
            desc: '엔드포인트별 요청 횟수를 KV에 기록한다. 게스트 분석은 생애 3회로 제한하여 남용을 방지한다.',
          },
        ].map(({ title, desc }) => (
          <div key={title} className="py-2">
            <p className="text-base font-semibold text-gray-200 mb-1">{title}</p>
            <p className="text-base text-gray-400">{desc}</p>
          </div>
        ))}
      </div>
    </div>

    {/* 사용자 경험 데이터 수집 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-2">사용자 경험 데이터 수집</h3>
      <p className="text-base text-gray-400 leading-relaxed mb-3">
        헬스티어 개발 당시 사용자 행동을 측정할 수 없어 기능 개선 방향을 감으로 잡아야 했다.
        TalonInsight에서는 이를 보완하기 위해 처음부터 데이터 수집을 설계에 포함했다.
      </p>
      <div className="space-y-2">
        {[
          '랜딩 노출 → 분석 실행 → 피드백 제출 단계별 전환율 추적',
          'A/B 테스팅 인프라 — Hero 텍스트 변형별 전환율 비교할 수 있도록 설계',
          '사용 목적 / 재사용 이유 / 궁금한 점 수집 (user_experience_events)',
          'Google Analytics 연동 — 유입 경로, 이탈 지점 분석',
        ].map((item, i) => (
          <div key={i} className="text-base text-gray-400 flex items-start gap-2">
            <span className="text-orange-500 mt-0.5 shrink-0">→</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>

  </div>
)

const Section4 = () => (
  <div className="space-y-8">
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-4">💡 깨달은 점</h3>
      <div className="space-y-8">

        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(1) "해자가 필요하다"</p>
          <p className="text-base text-gray-400 leading-relaxed">
            AI Wrapper 서비스를 준비하다 보니 기술적 우위, 독점적 데이터, 혹은 견고한 사용자 층 등
            다른 경쟁자나 AI가 단숨에 복제할 수 없는 고유한 가치가 무엇일지 고민하게 되는 계기가 되었다.
          </p>
        </div>

        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(2) "국내보다 해외 커뮤니티 마케팅이 훨씬 빡세다."</p>
          <p className="text-base text-gray-400 leading-relaxed">
            국내 결제 시스템 도입 시 발생하는 행정적 지연(약 1개월)을 확인하고, 1~4일 만에 연동이 가능한 Paddle과
            PayPal을 선택해 즉시 글로벌 시장으로 선회했다. 그러나 해외 커뮤니티는 훨씬 냉혹했다.
            주 타겟층에 맞춰 Reddit, YCombinator, IndieHackers, Peerlist, Discord 인디 해커 관련 여러 서버,
            X(Twitter)등 을 통해 홍보를 시도하였으나 카르마가 부족하다는 이유로 게시글이 삭제됨은 물론 강제 퇴장도 겪었다.
            겨우 어떻게 올리더라도 해외 커뮤니티 규모가 큰 만큼 빠르게 글이 묻혀 그 파급력이 미미했다.
            이런 경험을 하면서 단순한 마케팅 방식의 한계를 절감했다.
          </p>
        </div>

      </div>
    </div>
  </div>
)

// ─── Main Modal ───────────────────────────────────────────────────────────────

const TalonInsightModal = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState(0)

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="bg-gray-950 border border-orange-900/40 rounded-3xl w-full mx-4 flex flex-col overflow-hidden shadow-2xl"
        style={{ maxWidth: '1350px', height: '90vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-orange-900/30 shrink-0">
          <div>
            <p className="text-orange-400 text-xs tracking-widest uppercase mb-0.5">Project Detail</p>
            <h2 className="text-2xl font-black text-white">TalonInsight</h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:border-orange-500 hover:text-orange-400 transition-colors text-lg"
          >×</button>
        </div>

        {/* TOC Tabs */}
        <div className="flex border-b border-orange-900/20 shrink-0 overflow-x-auto">
          {TOC.map((t, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`shrink-0 px-6 py-3.5 text-sm font-semibold transition-all duration-200 border-b-2 ${
                activeTab === i
                  ? 'border-orange-500 text-orange-300 bg-orange-900/10'
                  : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-800/30'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-7">
          {activeTab === 0 && <Section1 />}
          {activeTab === 1 && <Section2 />}
          {activeTab === 2 && <Section3 />}
          {activeTab === 3 && <Section4 />}
        </div>
      </div>
    </div>,
    document.body
  )
}

export default TalonInsightModal
