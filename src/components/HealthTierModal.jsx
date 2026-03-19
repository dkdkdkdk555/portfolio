import { useState } from 'react'
import { createPortal } from 'react-dom'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atomOneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import appleIcon from '../assets/image/apple.svg'
import googlePlayIcon from '../assets/image/googleplay.svg'
import htFunc1 from '../assets/image/healthtier_func/1.png'
import htFunc2 from '../assets/image/healthtier_func/2.png'
import htFunc3 from '../assets/image/healthtier_func/3.png'
import htFunc4 from '../assets/image/healthtier_func/4.png'
import htFunc5 from '../assets/image/healthtier_func/5.png'
import htFunc6 from '../assets/image/healthtier_func/6.png'
import htFunc7 from '../assets/image/healthtier_func/7.png'
import htFunc8 from '../assets/image/healthtier_func/8.png'
import htFunc9 from '../assets/image/healthtier_func/9.png'
import htFunc10 from '../assets/image/healthtier_func/10.png'
import htFunc11 from '../assets/image/healthtier_func/11.png'
import flutterArchImg from '../assets/image/flutter_architecture.png'
import systemArchPdf from '../assets/image/system_architecture.pdf'

const FUNC_IMAGES = [htFunc1, htFunc2, htFunc3, htFunc4, htFunc5, htFunc6, htFunc7, htFunc8, htFunc9, htFunc10, htFunc11]

const TOC = ['1. 프로젝트 개요', '2. 설계', '3. 기술 선정과 그 이유', '4. 깨달은 점']

const LINKS = [
  { label: 'App Store', url: 'https://apps.apple.com/app/id6753325210', type: 'apple' },
  { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.health.tier&pcampaignid=web_share', type: 'google' },
  { label: 'GitHub-Flutter', url: 'https://github.com/dkdkdkdk555/health_tier', type: 'github' },
  { label: 'GitHub-Spring', url: 'https://github.com/dkdkdkdk555/cmusr-api', type: 'github' },
  { label: 'Web', url: 'https://health-tier.com', type: 'web' },
]

const LinkIcon = ({ type }) => {
  if (type === 'apple') return <img src={appleIcon} alt="" className="w-4 h-4 invert opacity-90" />
  if (type === 'google') return <img src={googlePlayIcon} alt="" className="w-4 h-4 invert opacity-90" />
  if (type === 'github') return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  )
  if (type === 'web') return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
  )
  return null
}

// ─── Code Snippets ─────────────────────────────────────────────────────────────

const C = {
  dioBefore: `// service/webtoon_model.dart
Future<List<WebtoonDto>> getWebtoonList() async {
  final uri = Uri.parse("$url/today");
  Response response = await get(uri); // 헤더 없음, 인증 없음

  if (response.statusCode != 200) {
    throw('Fail to api'); // 에러 메시지가 문자열
  }
  // 이후 JSON 파싱...
}

// 각 메서드마다 동일한 에러 처리를 반복
if (response.statusCode != 200) {
  throw('Fail to api'); // 동일 코드가 3곳에 중복
}

// ViewModel에서 try-catch 없음 → 에러가 UI까지 전파되어 앱 크래시 위험
Future<void> getWebtoonListFromModel() async {
  list = await model.getWebtoonList(); // 에러 처리 없음
  notifyListeners();
}`,

  dioAfter: `// api/configure_dio.dart
Dio createAuthDio(Ref ref) {
  final dio = Dio(BaseOptions(
    connectTimeout: const Duration(seconds: 10),
    receiveTimeout: const Duration(seconds: 6),
  ));

  // 요청 인터셉터: JWT 자동 주입
  dio.interceptors.add(InterceptorsWrapper(
    onRequest: (options, handler) async {
      final token = await SharedPreferences.getInstance()
                        .then((p) => p.getString('accessToken'));
      options.headers['Authorization'] = 'Bearer $token';
      handler.next(options);
    },
  ));

  // 에러 인터셉터: 토큰 갱신 + 재시도
  dio.interceptors.add(ErrorInterceptor(ref));

  return dio;
}

// interceptors/error_interceptor.dart
class ErrorInterceptor extends InterceptorsWrapper {
  @override
  void onError(DioException err, ErrorInterceptorHandler handler) async {
    final statusCode = err.response?.statusCode;
    final errorCode = err.response?.data['errorCode'];

    if (statusCode == 401) {
      if (errorCode == 'TOKEN_EXPIRED') {
        final newToken = await ref.read(accessTokenRefreshProvider.future);
        err.requestOptions.headers['Authorization'] = 'Bearer $newToken';
        final response = await dio.fetch(err.requestOptions);
        return handler.resolve(response);
      }
      if (errorCode == 'RELOGIN_REQUIRED') {
        // 재로그인 다이얼로그 표시
      }
    }

    switch (statusCode) {
      case 400: showErrorSnackBar('잘못된 요청입니다');
      case 404:
        ref.invalidate(feedDetailProvider);
        showErrorSnackBar('존재하지 않는 콘텐츠입니다');
      case 409: showErrorSnackBar('이미 존재하는 데이터입니다');
      case 413: showErrorSnackBar('파일 크기가 너무 큽니다');
      case 423: showErrorSnackBar('AI 분석 횟수를 초과했습니다');
      case 500: showErrorSnackBar('서버 오류가 발생했습니다');
    }
    handler.next(err);
  }
}`,

  riverpodBefore: `// webtoon_list_view_model.dart
class WebtoonListViewModel extends ChangeNotifier {
  List<WebtoonDto>? list;

  Future<void> getWebtoonListFromModel() async {
    list = await model.getWebtoonList();
    if (list != null) {
      notifyListeners(); // 수동으로 UI 갱신 트리거
    }
  }
}

// 화면에서 ListenableBuilder로 감지
class _WebtoonListState extends State<WebtoonList> {
  final webtoonListViewModel = WebtoonListViewModel(WebtoonModel());

  @override
  void initState() {
    super.initState();
    _loadWebtoonList();
  }

  Future<void> _loadWebtoonList() async {
    await webtoonListViewModel.getWebtoonListFromModel();
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: webtoonListViewModel,
      builder: (context, child) {
        if (webtoonListViewModel.list == null || webtoonListViewModel.list!.isEmpty) {
          return const Center(child: CircularProgressIndicator());
        }
        // ...
      },
    );
  }
}`,

  riverpodAfter: `// providers/feed_providers.dart
final feedService = Provider<FeedService>((ref) {
  return FeedService(ref.watch(dioProvider));
});

final feedPaginationProvider = StateNotifierProvider.family<
  FeedPaginationNotifier, AsyncValue<List<Feed>>, FeedQueryParams>((ref, params) {
  return FeedPaginationNotifier(ref.watch(feedService), params);
});

// 화면에서 선언적으로 사용
final feedState = ref.watch(feedPaginationProvider(params));
feedState.when(
  loading: () => CircularProgressIndicator(),
  error: (e, st) => ErrorWidget(e),
  data: (feeds) => FeedList(feeds),
);`,

  routerBefore: `// webtoon_list.dart
Navigator.push(
  context,
  MaterialPageRoute(
    builder: (context) => WebtoonDetail(
      id: webtoon.id,
      title: webtoon.title,
      thumb: webtoon.thumb,
    ),
  ),
);
// 화면 이동이 필요한 모든 곳에서 생성자를 통해 데이터를 직접 전달 (강한 결합)`,

  routerAfter: `// router.dart (중앙 집중 경로 관리)
GoRoute(
  path: '/cmu/feed/:feedId',
  pageBuilder: (context, state) => CupertinoPage(
    child: FeedDetail(
      feedId: state.pathParameters['feedId']!,
      isFromNotifi: state.uri.queryParameters['isFromNotifi'] == 'true',
    ),
  ),
),

// 실행부: 경로 문자열만으로 이동 (유연한 결합)
context.push('/cmu/feed/$feedId?isFromNotifi=true');`,

  aopCode: `// Authentication.java - @Authentication 어노테이션 정의
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Authentication {
    boolean required() default true;
    // required=true  → 토큰 필수 (없으면 RELOGIN_REQUIRED)
    // required=false → 토큰 선택 (없어도 진행, userId=null)
}

// AuthenticationAspect.java
@Aspect
@Component
@RequiredArgsConstructor
public class AuthenticationAspect {

    private final JwtTokenProvider jwtTokenProvider;

    @Around("@annotation(com.healthtier.cmusr_api.security.annotation.Authentication)")
    public Object authenticateToken(ProceedingJoinPoint joinPoint) throws Throwable {
        HttpServletRequest request = ((ServletRequestAttributes)
            RequestContextHolder.currentRequestAttributes()).getRequest();
        String authorizationHeader = request.getHeader("Authorization");

        MethodSignature signature = (MethodSignature) joinPoint.getSignature();
        Method method = signature.getMethod();
        Authentication authenticationAnnotation = method.getAnnotation(Authentication.class);
        boolean isRequired = authenticationAnnotation.required();

        if (authorizationHeader == null || !authorizationHeader.startsWith(JwtProperties.TOKEN_PREFIX)) {
            if (isRequired) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    ErrorResponse.builder().code("RELOGIN_REQUIRED").build()
                );
            } else {
                request.setAttribute("userId", null);
                return joinPoint.proceed();
            }
        }
        try {
            Long userId = jwtTokenProvider.getUserIdFromToken(authorizationHeader);
            String nickname = jwtTokenProvider.getNicknameFromToken(authorizationHeader);
            request.setAttribute("userId", userId);
            request.setAttribute("nickname", nickname);
            return joinPoint.proceed();
        } catch (TokenExpiredException e) {
            if (isRequired) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    ErrorResponse.builder().code("TOKEN_EXPIRED").build()
                );
            } else {
                request.setAttribute("userId", null);
                return joinPoint.proceed();
            }
        } catch (JWTVerificationException e) {
            if (isRequired) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                    ErrorResponse.builder().code("RELOGIN_REQUIRED").build()
                );
            } else {
                request.setAttribute("userId", null);
                return joinPoint.proceed();
            }
        }
    }
}

// ReplyController.java - 적용 예시
@GetMapping("/reply/{cmuId}")
@Authentication(required = false)   // ← 한 줄로 인증 정책 선언
public ResponseEntity<ScrollResponse<ReplyResponseDto>> getReplies(...) { ... }

@PostMapping("/cud/reply")
@Authentication(required = true)    // ← 한 줄로 인증 필수 선언
public ResponseEntity<ReplyResponseDto> writeReply(...) { ... }`,

  s3Before: `// 변경 전 흐름
[Flutter 앱]
    │  multipart/form-data (이미지 바이너리 전체)
    ▼
[Spring 서버 /images/upload-multiple]
    │  1. MultipartFile 메모리 적재
    │  2. ImageIO.read() → BufferedImage 변환
    │  3. 800×800 리사이즈 (Thumbnailator)
    │  4. ByteArrayOutputStream 변환
    │  5. AWS SDK putObject() 호출
    ▼
[S3 버킷]
    │  업로드 완료 URL 반환
    ▼
[Spring 서버] → URL 목록을 클라이언트에 응답`,

  s3After: `// 변경 후 흐름
[Flutter 앱]
    │  { folder, files: [{fileName, contentType}], deleteUrls } (경량 JSON)
    ▼
[Spring 서버 POST /s3/presigned]
    │  1. 기존 이미지 삭제 (presigned DELETE URL 생성 → HTTP DELETE)
    │  2. S3Presigner로 업로드용 Presigned PUT URL 생성 (유효기간 5분)
    │  3. Presigned URL 목록만 반환 (이미지 바이너리 없음)
    ▼
[Flutter 앱]
    │  Presigned URL로 이미지 바이너리를 S3에 직접 PUT
    ▼
[S3 버킷] ← 클라이언트와 직접 통신
    │
    ▼
[Flutter 앱]  →  서버에 최종 저장된 URL 문자열만 전달
    ▼
[Spring 서버] → DB에 URL 저장만 수행

// S3Service.java
public String generatePresignedUrl(String folder, String filename, String contentType) {
    try (S3Presigner presigner = S3Presigner.builder()
            .region(Region.of(region))
            .credentialsProvider(DefaultCredentialsProvider.create())
            .build()) {

        PutObjectRequest objectRequest = PutObjectRequest.builder()
                .bucket(bucket).key(folder + "/" + filename)
                .contentType(contentType).build();

        PresignedPutObjectRequest presignedRequest = presigner.presignPutObject(b -> b
                .signatureDuration(Duration.ofMinutes(5))
                .putObjectRequest(objectRequest)
        );
        return presignedRequest.url().toString();
    }
}

// 변경 후 AuthController.java
@PostMapping("/s3/presigned")
@Authentication
public ResponseEntity<List<String>> getPresignedUrl(@RequestBody PresignRequest req) {
    if (req.getDeleteUrls() != null) {
        imageUploadService.deleteImagesUsingS3Presigned(req.getDeleteUrls());
    }
    List<String> presignedList = new ArrayList<>();
    for (FileNameAndContentType f : req.getFiles()) {
        presignedList.add(
            s3Service.generatePresignedUrl(req.getFolder(), f.getFileName(), f.getContentType())
        );
    }
    return ResponseEntity.ok(presignedList);
}

// 변경 후 프로필 이미지 컨트롤러
@PostMapping("/profile/img")
public ResponseEntity<String> createOrUpdateProfileImage(
    @RequestParam("image") String imagePath  // ← 클라이언트가 S3 업로드 후 URL만 전달
) {
    userService.updateProfileImgPath(userId, imagePath);
}`,
}

// ─── Sub Components ─────────────────────────────────────────────────────────────

const Carousel = ({ images }) => {
  const [idx, setIdx] = useState(0)
  const total = images.length
  const prev = () => setIdx(i => (i - 1 + total) % total)
  const next = () => setIdx(i => (i + 1) % total)
  const leftIdx = (idx - 1 + total) % total
  const rightIdx = (idx + 1) % total

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center justify-center gap-4 w-full">
        <button
          onClick={prev}
          className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full border border-orange-700/50 text-orange-400 hover:bg-orange-900/30 transition-colors text-lg"
        >‹</button>

        <div className="flex items-center justify-center gap-6 overflow-hidden">
          {/* 왼쪽 이미지 */}
          <img
            src={images[leftIdx]}
            alt=""
            onClick={prev}
            className="h-[480px] w-auto object-contain rounded-xl opacity-40 scale-90 cursor-pointer hover:opacity-60 transition-all duration-300 shrink-0"
          />
          {/* 중앙 이미지 */}
          <img
            src={images[idx]}
            alt={`기능 ${idx + 1}`}
            className="h-[720px] w-auto object-contain rounded-2xl shadow-2xl shadow-orange-900/30 transition-all duration-300 shrink-0"
          />
          {/* 오른쪽 이미지 */}
          <img
            src={images[rightIdx]}
            alt=""
            onClick={next}
            className="h-[480px] w-auto object-contain rounded-xl opacity-40 scale-90 cursor-pointer hover:opacity-60 transition-all duration-300 shrink-0"
          />
        </div>

        <button
          onClick={next}
          className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full border border-orange-700/50 text-orange-400 hover:bg-orange-900/30 transition-colors text-lg"
        >›</button>
      </div>

      {/* 인디케이터 */}
      <div className="flex gap-1.5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'bg-orange-400 w-4' : 'bg-orange-900/60'}`}
          />
        ))}
      </div>
      <p className="text-xs text-gray-500">{idx + 1} / {total}</p>
    </div>
  )
}

const CodeBlock = ({ label, code, id, language = 'dart', openCodes, toggleCode }) => (
  <div className="mb-3">
    <button
      onClick={() => toggleCode(id)}
      className="w-full flex items-center justify-between px-0 py-2 transition-colors text-left border-b border-gray-800"
    >
      <span className="text-xs font-mono text-gray-400">{label}</span>
      <span className="text-orange-400 text-xs">{openCodes[id] ? '▲ 접기' : '▼ 펼치기'}</span>
    </button>
    {openCodes[id] && (
      <SyntaxHighlighter
        language={language}
        style={atomOneDark}
        customStyle={{ background: 'transparent', fontSize: '0.75rem', padding: '0.75rem 0', margin: 0 }}
        wrapLongLines={false}
      >
        {code}
      </SyntaxHighlighter>
    )}
  </div>
)

const ImprovementTable = ({ rows }) => (
  <div className="mb-4">
    <table className="w-full text-base">
      <thead>
        <tr className="border-b border-gray-800">
          {rows[0].map((h, i) => (
            <th key={i} className="px-2 py-1.5 text-left text-orange-300 font-semibold">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.slice(1).map((row, i) => (
          <tr key={i} className="border-b border-gray-800/30 last:border-0">
            {row.map((cell, j) => (
              <td key={j} className="px-2 py-1.5 text-gray-400">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

// ─── Sections ───────────────────────────────────────────────────────────────────

const Section1 = () => (
  <div className="space-y-8">
    <div className="flex flex-wrap gap-3">
      {LINKS.map((link, i) => (
        <a
          key={i}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 border border-orange-700/50 rounded-full text-sm text-orange-300 hover:bg-orange-900/20 hover:border-orange-500 transition-all duration-200"
        >
          <LinkIcon type={link.type} />
          <span>{link.label}</span>
        </a>
      ))}
    </div>

    <div>
      <h3 className="text-lg font-bold text-orange-300 mb-4">기능 소개</h3>
      <Carousel images={FUNC_IMAGES} />
    </div>
  </div>
)

const Section2 = () => {
  const [pdfZoom, setPdfZoom] = useState(100)

  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-orange-300">시스템 아키텍처</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPdfZoom(z => Math.max(z - 25, 50))}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-300 hover:border-orange-500 hover:text-orange-400 transition-colors text-lg font-bold"
            >－</button>
            <span className="text-xs text-gray-400 w-10 text-center">{pdfZoom}%</span>
            <button
              onClick={() => setPdfZoom(z => Math.min(z + 25, 300))}
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-300 hover:border-orange-500 hover:text-orange-400 transition-colors text-lg font-bold"
            >＋</button>
          </div>
        </div>
        <div className="w-full overflow-auto bg-gray-950 rounded-xl" style={{ height: '600px' }}>
          <embed
            key={pdfZoom}
            src={`${systemArchPdf}#toolbar=0&navpanes=0&scrollbar=0&zoom=${pdfZoom}`}
            type="application/pdf"
            style={{ width: '100%', height: '600px', border: 'none', display: 'block' }}
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-orange-300 mb-4">플러터 아키텍처</h3>
        <div className="w-full rounded-xl overflow-hidden bg-gray-950/50 flex items-center justify-center p-4">
          <img src={flutterArchImg} alt="Flutter Architecture" className="rounded-lg" style={{ maxWidth: '480px', width: '100%', height: 'auto' }} />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-orange-300 mb-4">ERD</h3>
        <div className="w-full rounded-xl overflow-hidden" style={{ height: '640px' }}>
          <iframe
            src="/erd.html"
            title="ERD"
            className="w-full h-full"
            style={{ border: 'none' }}
          />
        </div>
      </div>
    </div>
  )
}

const Section3 = ({ openCodes, toggleCode }) => (
  <div className="space-y-12">

    {/* 네트워크 통신 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-1">네트워크 통신 — Dio 패키지 와 인터셉터 패턴</h3>
      <p className="text-base text-gray-400 leading-relaxed mb-4">
        단순한 데이터 수신을 넘어 인증 보안(JWT)과 예외 처리 중앙 집중화를 위해 http 패키지 대신 Dio와 인터셉터 패턴을 도입했습니다.
      </p>

      <CodeBlock id="dioBefore" label="✗ Toonflix — http 패키지 & 분산된 로컬 에러 처리" code={C.dioBefore} openCodes={openCodes} toggleCode={toggleCode} />
      <CodeBlock id="dioAfter" label="✓ health_tier — Dio 패키지 & ErrorInterceptor 중앙 처리" code={C.dioAfter} openCodes={openCodes} toggleCode={toggleCode} />

      <div className="space-y-3 mt-4">
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">요청 헤더 코드와 인증 로직의 파편화</p>
          <p className="text-base text-gray-400 mb-1">- 인증이 필요한 API가 늘어날수록 토큰 주입 누락 가능성 증가</p>
          <p className="text-base text-gray-400 mb-2">- 인증 필수 API 요청과 단순 조회 같은 인증이 불필요한 API 요청의 분리가 필요</p>
          <p className="text-base text-sky-300">→ 필요에 따라 헤더가 커스텀된 Dio 객체를 각 API 요청 서비스에서 주입하는 방식으로, 인증 여부에 따라 서비스를 분리하여 유지보수 효율을 높였다.</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">에러 처리의 중복과 불완전성</p>
          <p className="text-base text-gray-400 mb-1">- 모든 서비스 메서드마다 statusCode 체크 및 try-catch를 반복적으로 작성 (코드 중복)</p>
          <p className="text-base text-gray-400 mb-2">- 에러 메시지가 String 타입으로만 전달되어 에러 종류(404, 409, 500 등)별 세밀한 대응 불가</p>
          <p className="text-base text-sky-300">→ ErrorInterceptor 중앙 처리로 모든 API 예외를 한 곳에서 일관되게 관리하고, errorCode 기반의 정밀한 UI 피드백 구현</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">토큰 만료 시 사용자 경험 저하</p>
          <p className="text-base text-gray-400 mb-2">- 사용 중 토큰이 만료되면(401) 즉시 로그아웃 시키거나, UI 계층에서 복잡한 재요청 로직을 직접 핸들링해야 함</p>
          <p className="text-base text-sky-300">→ 인터셉터가 백그라운드에서 토큰 갱신을 요청하고 기존 요청을 자동으로 재시도하여 사용자는 끊김 없는 서비스 경험</p>
        </div>
      </div>
    </div>

    {/* 상태관리 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-1">상태관리 — Riverpod 패키지</h3>
      <p className="text-base text-gray-400 leading-relaxed mb-4">
        헬스티어는 탭이 여러 개로 나뉘어 있습니다. 체중 탭은 식단 기록과 체성분 기록이라는 탭으로 나뉘어져 있고, 체중 탭에서의 데이터를 활용하는 통계 탭도 있습니다. 커뮤 탭의 데이터는 또 회원 탭에서 보여져야 합니다. 이렇듯 데이터가 전역에서 공유되어야 하는 특성상 하나의 위젯 트리 내부에 국한된 상태 공유 방식으로는 한계가 있었습니다. 그래서 전역에서 데이터를 동기화하고, 데이터를 전달하는 로직과 UI를 분리하여 유지보수 효율을 높이기 위해 riverpod 패키지를 도입했습니다.
      </p>

      <CodeBlock id="riverpodBefore" label="✗ Toonflix — ChangeNotifier + ListenableBuilder" code={C.riverpodBefore} openCodes={openCodes} toggleCode={toggleCode} />
      <CodeBlock id="riverpodAfter" label="✓ health_tier — Riverpod 2.6.1" code={C.riverpodAfter} openCodes={openCodes} toggleCode={toggleCode} />

      <div className="space-y-3 mt-4">
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">명령형 방식의 수동적인 UI 변경</p>
          <p className="text-base text-gray-400 mb-1">- 화면 변경 트리거 누락 가능성 → UI 미갱신</p>
          <p className="text-base text-gray-400 mb-2">- 비동기 로딩/에러/데이터 3가지 상태를 null 체크로만 구분 → 상태 표현 불완전</p>
          <p className="text-base text-sky-300">→ AsyncValue&lt;T&gt;가 loading/error/data 3상태를 타입 레벨에서 강제하여 선언적 방식으로 해결 — 누락 없이 상태에 따른 UI 갱신, 상태 표현 예측 가능</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">화면 간 상태 공유 불가</p>
          <p className="text-base text-gray-400 mb-2">- notifier를 상속받은 클래스의 객체를 각 화면에서 새로 인스턴스를 생성하여 리스너에서 트리거를 받는 구조</p>
          <p className="text-base text-sky-300">→ 전역 Provider로 어느 화면에서든 동일 상태 공유</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">캐시 수동 정리</p>
          <p className="text-base text-gray-400 mb-2">- StatefulWidget의 dispose() 메소드를 재정의하여 webtoonListViewModel.dispose()를 호출해야 함</p>
          <p className="text-base text-sky-300">→ Provider 클래스 상속 시, 화면 종료하면 상태 자동 해제(autoDispose)로 메모리 누수 방지</p>
        </div>
      </div>
    </div>

    {/* 화면 라우팅 */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-1">화면 라우팅 — GoRouter 패키지</h3>
      <p className="text-base text-gray-400 leading-relaxed mb-4">
        위에서 언급한 것처럼, 여러 화면이 얽혀 있는 특성상 위젯 트리를 넘나드는 경우가 많았습니다. Flutter SDK에서 기본적으로 제공되는 Navigator push 방식은 위젯 트리를 Stack처럼 쌓는 방식으로 화면 간 이동을 관리하는 원리로, 새로 띄워진 화면이 기존 위젯 트리의 최상위 위젯과 무관하거나 딥링크 구현의 경우 세 가지 문제점이 발생했습니다.
      </p>
      <div className="mb-4 space-y-1">
        <p className="text-base text-gray-400">1. 기존 위젯 트리의 스타일 속성을 상속받지 못해 노란 밑줄 경고가 표시된다.</p>
        <p className="text-base text-gray-400">2. 뒤로 가기 시 연관 없는 경로가 나오거나 검은 화면이 나오는 문제</p>
        <p className="text-base text-gray-400">3. 화면 이동 시 내비게이션 바가 사라지는 문제</p>
      </div>
      <p className="text-base text-gray-400 leading-relaxed mb-4">
        이미 개발이 70% 이상 진행된 상태에서 위 같은 문제에 직면하니 무척 당황스러웠지만, go_router 패키지를 이용해 라우팅을 최상위 위젯을 감싼 ShellRoute에서 중앙 관리하고 각 UI에 산개된 화면 이동 코드만 수정하면 된다는 LLM의 조언에 따라 도입하게 되었습니다.
      </p>

      <CodeBlock id="routerBefore" label="✗ Toonflix — Navigator.push 기반" code={C.routerBefore} openCodes={openCodes} toggleCode={toggleCode} />
      <CodeBlock id="routerAfter" label="✓ health_tier — GoRouter 기반 선언적 라우팅" code={C.routerAfter} openCodes={openCodes} toggleCode={toggleCode} />

      <div className="space-y-3 mt-4">
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">계층 파악의 어려움</p>
          <p className="text-base text-gray-400 mb-1">- 각 화면에서 Navigator.push를 직접 호출하여 전체 페이지 계층 파악이 어려움 (관리 복잡도 증가)</p>
          <p className="text-base text-gray-400 mb-2">- 파라미터를 생성자로 직접 전달하여 화면 간 의존성이 강해지고 유지보수 시 수정 범위가 넓어짐</p>
          <p className="text-base text-sky-300">→ router.dart 한 곳에서 앱의 모든 경로를 정의하는 중앙 집중식 관리로 라우팅 구조 가시성 확보</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">외부 진입(딥링크/푸시 알림) 대응 불가</p>
          <p className="text-base text-sky-300">→ URL 기반 라우팅을 통해 healthtierscheme:// 커스텀 스킴을 자동 매핑</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">플랫폼 확장성(Web) 고려 부족</p>
          <p className="text-base text-gray-400 mb-2">- 웹 배포 시 브라우저의 뒤로 가기 버튼이나 URL 직접 입력, 주소 공유 기능이 정상적으로 동작하지 않음</p>
          <p className="text-base text-sky-300">→ 웹 표준에 부합하는 경로 시스템을 도입하여 브라우저 환경에서도 네이티브 앱과 동일한 사용자 경험 제공</p>
        </div>
      </div>
    </div>

    {/* AOP */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-1">백엔드 — AOP로 인증 로직 공통화</h3>
      <CodeBlock id="aopCode" label="AuthenticationAspect.java — 인증 로직 중앙 집중" code={C.aopCode} language="java" openCodes={openCodes} toggleCode={toggleCode} />

      <ImprovementTable rows={[
        ['구분', '변경 전', '변경 후'],
        ['컨트롤러의 역할', '인증 + 비즈니스 로직', '비즈니스 로직만'],
        ['인증 로직 위치', '각 컨트롤러 메서드 내부', 'AuthenticationAspect 단일 클래스'],
      ]} />

      <div className="space-y-3">
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">관심사의 분리</p>
          <p className="text-base text-sky-300">→ 컨트롤러는 "인증된 userId로 무엇을 할 것인가"에만 집중하면 됨</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">코드 중복 제거</p>
          <p className="text-base text-gray-400 mb-2">변경 전: 인증이 필요한 컨트롤러 N개 → try-catch 블록 N번 복붙<br />변경 후: 인증이 필요한 메서드 N개 → @Authentication 어노테이션 N번</p>
          <p className="text-base text-sky-300">→ 새 API 엔드포인트에 인증이 필요할 때, 기존에는 40줄짜리 try-catch를 복붙해야 했지만 이제는 @Authentication 한 줄로 해결</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-2">에러 코드 세분화</p>
          <ImprovementTable rows={[
            ['상황', '변경 전', '변경 후'],
            ['토큰 없음', 'null → 구분 불명확', 'RELOGIN_REQUIRED'],
            ['토큰 만료', 'null (JwtTokenProvider가 삼킴)', 'TOKEN_EXPIRED'],
            ['토큰 위조/형식 오류', 'null (JwtTokenProvider가 삼킴)', 'INVALID_TOKEN'],
          ]} />
        </div>
      </div>
    </div>

    {/* S3 Presigned URL */}
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-1">백엔드 — S3 Presigned URL 전환</h3>

      <CodeBlock id="s3Before" label="✗ 변경 전 흐름 — 서버가 이미지 바이너리를 직접 처리" code={C.s3Before} openCodes={openCodes} toggleCode={toggleCode} />
      <CodeBlock id="s3After" label="✓ 변경 후 흐름 — Presigned URL로 클라이언트가 S3에 직접 업로드" code={C.s3After} openCodes={openCodes} toggleCode={toggleCode} />

      <ImprovementTable rows={[
        ['구분', '변경 전', '변경 후'],
        ['서버 메모리', '이미지 바이너리 전체 적재', 'JSON 페이로드만 처리'],
        ['서버 CPU', '리사이즈(Thumbnailator) 연산', 'URL 서명 연산만'],
        ['서버 네트워크', '클라→서버 + 서버→S3 (2배 대역폭)', '클라→S3 직접 (서버 대역폭 0)'],
        ['동시 업로드 N건', '서버 메모리 N배 소비', '서버 부하 거의 없음'],
      ]} />

      <div className="space-y-3">
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">보안</p>
          <p className="text-base text-gray-400 mb-1">변경 전: 서버가 AWS SDK 자격증명(IAM)으로 직접 putObject 호출 → 서버 탈취 시 무제한 S3 접근 가능</p>
          <p className="text-base text-sky-300">→ 변경 후: 서버는 5분 만료 Presigned URL만 발급. 클라이언트가 해당 URL로만 특정 객체에 PUT 가능, 만료 후 URL 재사용 불가</p>
        </div>
        <div className="py-2">
          <p className="text-base font-semibold text-gray-300 mb-1">역할 분리</p>
          <p className="text-base text-gray-400 mb-1">변경 전: 서버 = 이미지 수신 + 리사이즈 + S3 업로드 + DB 저장 (4가지)</p>
          <p className="text-base text-sky-300">→ 변경 후: 서버 = URL 발급 + DB 저장 (2가지) / 이미지 처리 = Flutter의 ImageCompress로 이전 / S3 업로드 = 클라이언트가 직접 처리</p>
        </div>
      </div>
    </div>
  </div>
)

const Section4 = () => (
  <div className="space-y-8">
    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-4">💡 기획 측면에서</h3>
      <div className="space-y-5">
        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(1) "시장조사는 필수"</p>
          <p className="text-base text-gray-400 leading-relaxed">
            기성 다이어트 앱들과 비교하게 되면서 부족함을 느꼈다. 적어도 경쟁 앱들이 공통적으로 가지고 있는 편의 기능들은 모두 내 앱에 있어야 할 것 같아서 따라가려 애썼다.
            그러나 타 앱에서 검증된 편의 기능들을 모두 내 앱에 넣는다는 것은 복제품을 만드는 것에 불과했고 그것은 이미 융성한 기성 앱들과의 정면 승부를 의미함을 모르고 있었다. 기록 기능은 기성 앱들이 현저히 우수했고 비슷하다 하더라도 기존에 사용하던 앱에서 헬스티어로 갈아탈 이유가 없어 보였다. 커뮤니티를 활성화시키고 싶었지만 활성화되어 있는 커뮤에서 사용자도 없는 헬스티어로 이동할 이유 또한 없었다. 그렇다, 방향이 잘못됐었다. 경쟁이 치열한 시장에 그대로 뛰어드는 게 아니라 기존 경쟁 앱들이 놓치고 있는 미해결 문제를 찾거나 틈새 시장을 찾아야 했다. 이때의 깨달음으로 시장조사를 할 때 단순 기능을 살펴보는 것에서 "사용자들이 공통적으로 표출하는 불만이나 문제는 무엇인가"라는 관점을 가지게 되었고 기획 단계에서 방향을 설정할 때 정말 중요한 사안은 길거리에 나가 인터뷰를 하여 결정의 실마리를 얻는 등(이후 무산된 성형 시뮬레이션 앱 기획 당시 강남역에 나가 30명을 인터뷰했었다) 정성적인 정보에 귀를 기울이는 것이 얼마나 중요한지 알게 되었다.
          </p>
        </div>
        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(2) "제공하는 핵심 가치가 명확해야 한다."</p>
          <p className="text-base text-gray-400 leading-relaxed">
            많은 사람들이 사용했으면 하는 바람에 '내가 생각하는' 좋은 기능들을 마구 넣어 이도저도 아닌 앱이 돼버렸다. 처음 출시할 때는 핵심 가치는 한 가지면 충분하다. 이후의 확장은 개발자의 착각에서 비롯되면 안 된다. 실험을 통해 얻은 사용자 데이터 기반으로 어떤 기능이 필요한지 알아내고 적용해야 한다.
          </p>
        </div>
        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(3) "핵심 기능까지의 거리는 최단거리로"</p>
          <p className="text-base text-gray-400 leading-relaxed">
            고객이 제품의 가치를 체감하는 순간 — '아하 순간(Aha Moment)'을 빠르게 겪게 하기 위해서(제공하는 핵심 가치가 명확하다는 전제하에) 사용자가 처음 앱을 켠 순간부터 핵심 기능까지의 거리는 최단거리가 되어야 한다. 그 사이에 존재하는 버튼 하나, 시선을 끄는 문구 하나마저도(전환에 도움이 안 된다면) 모두 '저항'이라 생각해야 한다. 헬스티어는 핵심 가치가 명확하지 못함은 물론 그런 '저항'이 너무나도 많았다. '인트로 화면, 수도 없는 튜토리얼, 뭐부터 해야 하는지 감도 안 잡히는 화면, 불친절한 UI/UX..' 출시 후 《진화된 마케팅 그로스해킹》을 읽으면서 또 길거리에서 모집한 테스터들을 상대로 설문을 하면서 얼마나 사용자 입장에서 생각하지 않았는지 알게 되었다. 이후 기획된 TalonInsight에서는 이때의 깨달음을 반영하여 랜딩 페이지에 접속한 사용자가 검색 한 번에 핵심 기능을 이용할 수 있게 만들었다.
          </p>
        </div>
      </div>
    </div>

    <div>
      <h3 className="text-xl font-bold text-orange-300 mb-4">💡 개발 측면에서</h3>
      <div className="space-y-5">
        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(1) "테스트는 화면 단위로 미리미리"</p>
          <p className="text-base text-gray-400 leading-relaxed">
            출시 직전 대규모 버그 수정을 겪으며 테스트가 개발의 마지막 단계가 아니라 상시 단계여야 한다는 통념이 왜 사실인지 절감하게 됐다. 여기에 더해 AI까지 활용하여 테스트 케이스를 사전에 도출하고 이를 즉시 검증하는 테스트 체계가 필수적임을 깨달았다. 향후 프로젝트에서는 이를 어떻게 반영할지 더 고민해봐야겠다.
          </p>
        </div>
        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(2) "반응형 앱은 비율 기반보다는 수치 기반으로 설계하자"</p>
          <p className="text-base text-gray-400 leading-relaxed">
            처음에는 Flex 구조로 개발을 시작하였고 구현에만 바빴기에 기기 테스트가 제한적이었다. 잘 들어맞는 줄 알았으나 표본으로 설정한 기기와 비율이 상이한 기기로 테스트를 하자 overflowed 경고문이 범벅된 화면을 보게 되었다. 반응형 설계에 대해서는 LLM도 정답을 내놓지 못하였다.(다양한 방식으로 구현 가능해서 그런가) 실험 끝에 표본 기기와 현재 기기의 비율 차이인 ScreenRatio 상수를 추출하는 util 클래스를 만들어 화면 전역에서 해당 UI의 표본 기기에 맞춰진 정적인 수치에 비율을 곱하는 식으로 보정하여 해결하였다. 이렇게 하니 모든 디바이스에서 overflowed가 더 이상 보이지 않았고 누락되거나 사라지는 UI도 없었다. 하지만 어디까지나 앱에서만 자연스러운 반응형이 구현되었고 태블릿이나 데스크탑 화면에서는 특정 위젯의 크기가 비대해지거나 왜소해지는 현상은 해결할 수 없었다. 기기의 유형이 달라지는 경우는 ResponsiveBuilder를 이용해 분기하는 게 좋겠다.
          </p>
        </div>
        <div className="py-2">
          <p className="text-base font-bold text-gray-300 mb-2">(3) "사용자 경험 확보를 위한 설계의 필요성"</p>
          <p className="text-base text-gray-400 leading-relaxed">
            《진화된 마케팅 그로스해킹》을 읽으며 데이터 기반 기능 개발의 중요성을 깨달았다. 그러자 내가 설계한 DB 스키마에서 사용자 경험을 수집하거나 AB 테스트를 위한 설계가 하나도 첨가되어 있지 않음이 보였다. 로그 또한 '수집'만 설정해두었지 어떻게 활용하고 분석할 것인가에 대한 대책이 전혀 없었다. 이후 TalonInsight에서는 사용자 경험 수집을 목적으로 하는 테이블을 설계하여 방문자 대비 핵심 기능 사용률이 얼마인지, 어떤 사용자가 반복해 사용했는지, 어떤 용도로 사용하는지 알 수 있었다. 또 Google Analytics 같은 모니터링 솔루션을 활용해 어디서 유입이 발생하고, 어느 지점에서 이탈하는지, 내가 야심 차게 준비한 기능을 얼마나 사용하는지 알 수 있었다.
          </p>
        </div>
      </div>
    </div>
  </div>
)

// ─── Main Modal ─────────────────────────────────────────────────────────────────

const HealthTierModal = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState(0)
  const [openCodes, setOpenCodes] = useState({})
  const toggleCode = (key) => setOpenCodes(p => ({ ...p, [key]: !p[key] }))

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
            <h2 className="text-2xl font-black text-white">헬스티어</h2>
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
          {activeTab === 2 && <Section3 openCodes={openCodes} toggleCode={toggleCode} />}
          {activeTab === 3 && <Section4 />}
        </div>
      </div>
    </div>,
    document.body
  )
}

export default HealthTierModal
