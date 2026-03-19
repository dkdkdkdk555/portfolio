import { useState } from 'react'
import { createPortal } from 'react-dom'
import workflowImg from '../assets/image/workflow.png'
const wemeVideo = 'https://pub-d87b22b1640545f3b637c769879c11a3.r2.dev/weme.mov'

const N8nModal = ({ onClose }) => {
  const [zoomImg, setZoomImg] = useState(false)
  const [zoomVideo, setZoomVideo] = useState(false)

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="bg-gray-950 border border-orange-900/40 rounded-3xl w-full mx-4 flex flex-col overflow-hidden shadow-2xl"
        style={{ maxWidth: '900px', height: '90vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-orange-900/30 shrink-0">
          <div>
            <p className="text-orange-400 text-xs tracking-widest uppercase mb-0.5">Project Detail</p>
            <h2 className="text-2xl font-black text-white">n8n 개발 자동화 워크플로우</h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:border-orange-500 hover:text-orange-400 transition-colors text-lg"
          >×</button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-7 space-y-10 text-base text-gray-400 leading-relaxed">

          {/* 배경 */}
          <section>
            <h3 className="text-lg font-bold text-orange-300 mb-3">배경</h3>
            <p>
              헬스티어 개발 당시에도 생산성에 대한 갈증을 느끼고 있었다. 그래서 차기 프로젝트부터는 부분별로 외주를 맡겨
              (당시에도 디자인은 친구에게 외주를 맡기고 있었다.) 앱 공장을 구축할 생각을 진지하게 메모까지 적어가며 하기도 했었다.
              당시까지만 해도 코드 에이전트들의 성능이 프로젝트 개발에 전면적으로 도입할 정도는 아니라 체감하고 있었는데,
              헬스티어 출시를 마치고 개발 뉴스에 귀를 기울이니 '딸깍'의 시대가 열려 있어서 큰 충격이었다.
              그러나 한편으론 상상만 하던 '내가 놀고먹고 자는 동안에도 대신하여 앱을 개발하는 녀석'을 만들 기회라고 생각했고,
              이를 실현하기 위해 만들게 되었다.
            </p>
          </section>

          {/* 워크플로우 구성 */}
          <section>
            <h3 className="text-lg font-bold text-orange-300 mb-3">워크플로우 구성</h3>
            <ul className="space-y-1.5 pl-1">
              {[
                ['n8n', 'Workflow Orchestrator'],
                ['Claude Code', 'Main Coding Agent'],
                ['Ollama', '비용 효율적인 로컬 LLM'],
                ['Stitch', '디자인 전문 도구'],
                ['Taskmaster', '작업 관리'],
              ].map(([tool, desc]) => (
                <li key={tool} className="flex items-baseline gap-2">
                  <span className="text-orange-400 font-semibold shrink-0">{tool}</span>
                  <span className="text-gray-500">—</span>
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 워크플로우 이미지 */}
          <section>
            <h3 className="text-lg font-bold text-orange-300 mb-3">워크플로우 다이어그램</h3>
            <div
              className="w-full rounded-xl overflow-hidden bg-gray-900/50 cursor-zoom-in relative group"
              onClick={() => setZoomImg(true)}
            >
              <img
                src={workflowImg}
                alt="워크플로우 다이어그램"
                className="w-full h-auto object-contain rounded-xl"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/30 rounded-xl">
                <span className="text-white text-xs bg-black/60 px-3 py-1 rounded-full">클릭하여 확대</span>
              </div>
            </div>
          </section>

          {/* 워크플로우 핵심 */}
          <section>
            <h3 className="text-lg font-bold text-orange-300 mb-4">워크플로우의 핵심</h3>
            <div className="space-y-6">

              {/* 1 */}
              <div>
                <p className="font-bold text-gray-200 mb-2">1. 정형화된 PRD 생성</p>
                <p className="mb-3">
                  실행마다 결과물의 품질 차이가 크면 안 되니, 정형화된 PRD를 만들기 위해 AI Agent Node에 System Message로 PRD 템플릿과 프롬프트를 입력했다.
                </p>
                <div className="bg-gray-900 border border-gray-700/50 rounded-xl p-4 font-mono text-xs text-gray-300 whitespace-pre-wrap leading-relaxed">
{`당신의 출력은 아래 템플릿을 절대 수정하지 말고,
오직 빈칸만 채워서 완성해야 합니다.

# [프로젝트명] PRD

## 1. 개요
### 1.1 목적
[여기에 작성]

### 1.2 핵심 가치 제안
[여기에 작성]`}
                </div>
              </div>

              {/* 2 */}
              <div>
                <p className="font-bold text-gray-200 mb-2">2. Human In The Loop</p>
                <p>
                  디스코드 알림을 통해 PRD 생성 완료 시 인간이 개입하여 PRD 수정을 요청할 수 있게 만들었다.
                  최초 요구사항과 PRD의 간극을 줄이려 노력했다.
                </p>
              </div>

              {/* 3 */}
              <div>
                <p className="font-bold text-gray-200 mb-2">3. 맥락 보존</p>
                <p>
                  AI Agent Node에 지능만 연결한 경우, HITL로 PRD 수정을 시도했을 때 이전 결과물의 맥락을 잃게 되어 예상과 다른 결과가 나오게 된다.
                  이를 보완하고자 Simple Memory 노드를 연결하였다.
                </p>
              </div>

              {/* 4 */}
              <div>
                <p className="font-bold text-gray-200 mb-2">4. MCP 연동으로 각 작업의 전문화</p>
                <p>
                  디자인은 디자인 전문 툴에게, 작업 분할은 Taskmaster에게 분담하게 했다.
                </p>
              </div>
            </div>
          </section>

          {/* 예시 앱 */}
          <section>
            <h3 className="text-lg font-bold text-orange-300 mb-3">워크플로우로 제작된 예시 앱</h3>
            <p className="text-gray-200 font-semibold mb-1">WEME — 위치 기반 즉석 길거리 소개팅 앱</p>
            <div className="w-full flex justify-center bg-black rounded-xl overflow-hidden relative group">
              <video
                src={wemeVideo}
                controls
                className="max-h-[480px] w-auto rounded-xl"
                onDoubleClick={() => setZoomVideo(true)}
              />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <span className="text-white text-xs bg-black/60 px-3 py-1 rounded-full">더블클릭하여 확대</span>
              </div>
            </div>
          </section>

          {/* 성과 */}
          <section>
            <h3 className="text-lg font-bold text-orange-300 mb-3">성과</h3>
            <ul className="space-y-2 pl-1">
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">*</span>
                <span>설계와 기획에 집중</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-0.5">*</span>
                <span>
                  생산성 향상 — 전통적인 방식으로 제작된 헬스티어는 MVP를 만드는 데 7개월 이상이 걸렸지만,
                  코드량이 절반 규모인 예시 앱의 프로토타입을 만드는 데에 2시간이면 충분했다.
                </span>
              </li>
            </ul>
          </section>

        </div>
      </div>

      {/* 영상 확대 오버레이 */}
      {zoomVideo && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={e => { e.stopPropagation(); setZoomVideo(false) }}
        >
          <video
            src={wemeVideo}
            controls
            autoPlay
            className="max-w-[95vw] max-h-[95vh] rounded-xl shadow-2xl"
            onClick={e => e.stopPropagation()}
          />
          <button
            onClick={e => { e.stopPropagation(); setZoomVideo(false) }}
            className="absolute top-4 right-4 px-3 py-1 bg-black/60 hover:bg-black/80 border border-white/20 rounded-full text-xs text-white transition-colors"
          >
            닫기
          </button>
        </div>
      )}

      {/* 이미지 확대 오버레이 */}
      {zoomImg && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={e => { e.stopPropagation(); setZoomImg(false) }}
        >
          <img
            src={workflowImg}
            alt="워크플로우 다이어그램"
            className="max-w-[95vw] max-h-[95vh] object-contain rounded-xl shadow-2xl"
          />
          <button
            onClick={() => setZoomImg(false)}
            className="absolute top-4 right-4 px-3 py-1 bg-black/60 hover:bg-black/80 border border-white/20 rounded-full text-xs text-white transition-colors"
          >
            닫기
          </button>
        </div>
      )}
    </div>,
    document.body
  )
}

export default N8nModal
