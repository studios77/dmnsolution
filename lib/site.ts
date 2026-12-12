/**
 * 사이트 전체에 표기하는 회사명.
 *
 * 2026-10-05 부터 화면·제목·JSON-LD `name` 모두 한글 `디엠엔솔루션` 하나로 씁니다.
 * 예전 값은 로마자 `DMN솔루션` 이었고, 그 표기는 검색용으로만 아래
 * `SITE_ALTERNATE_NAMES` 와 `SEO_KEYWORDS` 에 남겨 둡니다(화면에는 나오지 않음).
 */
export const SITE_NAME = '디엠엔솔루션'

/**
 * 한글로 풀어 쓴 회사명.
 *
 * **검색창에는 이 표기로 칩니다.** 2026-09-07 에 확인한 문제입니다 — 사이트
 * 전체가 `DMN솔루션` 으로만 적혀 있어서 "디엠엔솔루션" 으로 검색하면 새 사이트가
 * 나오지 않았습니다. 검색엔진은 `DMN` 과 `디엠엔` 을 같은 말로 묶어 주지
 * 않습니다. 로마자를 한글 음차로 바꾸는 것은 사람이 하는 일이지 형태소 분석기가
 * 하는 일이 아닙니다.
 *
 * 그때 검색 결과에 뜨던 것은 리브랜딩 전 옛 사이트였고, 그 제목이
 * "스트리밍솔루션 | 디엠엔솔루션 – ..." 이라 이 표기를 갖고 있었습니다. 즉
 * 예전에는 잡히던 검색어를 리브랜딩하면서 잃은 것입니다.
 *
 * 그래서 제목·설명·JSON-LD·푸터에 이 표기를 싣습니다. **어느 한 곳이라도
 * 지우면 브랜드 검색이 다시 약해집니다.** 2026-10-05 부터는 `SITE_NAME` 도 같은
 * 값이라 화면에는 이 표기 하나만 나옵니다.
 */
export const SITE_NAME_KO = '디엠엔솔루션'

/** 사업자등록상 법인명. 푸터 표기와 JSON-LD `legalName` 이 같은 값을 봅니다. */
export const SITE_LEGAL_NAME = '(주)디엠엔솔루션'

/**
 * JSON-LD `alternateName` 에 싣는 같은 회사의 다른 표기들.
 *
 * 검색엔진에 "이 이름들은 전부 한 회사" 라고 알려 주는 자리입니다. 띄어쓴 형태를
 * 함께 두는 이유는 SEO_KEYWORDS 의 "서버이중화"/"서버 이중화" 와 같습니다.
 */
export const SITE_ALTERNATE_NAMES: string[] = [
  '디엠엔 솔루션',
  'DMN솔루션',
  'DMN 솔루션',
  'DMN Solution',
  'DMNSolution',
]

/**
 * Production site origin (trailing slash 없음).
 *
 * **www 가 정본입니다. apex(`dmns.co.kr`)로 되돌리지 마세요.**
 *
 * 2026-08-11 에 결정한 사항입니다. apex 는 열리지 않습니다 — 자체 네임서버
 * (`ns.dmns.co.kr`)를 쓰는데 apex 에 Cloudflare IP 가 A 레코드로 직접 박혀
 * 있어, 연결은 Cloudflare 엣지까지 가지만 그 호스트가 어느 프로젝트에도
 * 등록돼 있지 않아 내줄 인증서가 없고 TLS 에서 끊깁니다.
 *
 * apex 를 Pages 에 붙이려면 존을 Cloudflare 네임서버로 옮겨야 합니다. apex 는
 * DNS 규격상 CNAME 을 쓸 수 없어 Cloudflare 가 존을 직접 관리하며 CNAME
 * 플래트닝을 해줘야 하기 때문입니다. 자체 DNS 를 유지하기로 해서 apex 는
 * 쓰지 않습니다.
 *
 * 예전에는 이 값이 apex 였고, 그 탓에 sitemap.xml 의 21개 URL 과 모든
 * canonical, robots 의 Host·Sitemap 이 전부 열리지 않는 주소를 가리켰습니다.
 * 검색엔진이 사이트맵을 받아도 안의 주소가 하나도 열리지 않으니 색인될 수
 * 없었습니다. 값만 바꾸면 그 상태로 되돌아갑니다.
 *
 * 나중에 apex 를 살리게 되면 순서를 지키세요:
 *   1. 네임서버 이전(또는 자사 서버에서 apex 를 직접 서빙하고 www 로 301)
 *   2. `https://dmns.co.kr/` 이 200 으로 열리는지 확인
 *   3. 그 뒤에 이 값을 바꾸고, 한쪽으로 301 을 걸어 주소를 하나로 모음
 */
export const SITE_ORIGIN = 'https://www.dmns.co.kr'

export function serviceCanonicalUrl(slug: string): string {
  return `${SITE_ORIGIN}/services/${slug}/`
}

/**
 * 검색엔진 사이트 소유확인 코드.
 *
 * 각 서비스에 사이트를 등록하면 발급되는 값입니다. 빈 문자열이면 해당 meta
 * 태그를 출력하지 않으므로, 받은 것만 채워 넣으면 됩니다.
 *
 *   네이버  https://searchadvisor.naver.com  → 사이트 등록 → HTML 태그 확인
 *   구글    https://search.google.com/search-console → 소유권 확인 → HTML 태그
 *
 * 등록 자체가 중요합니다 — 특히 네이버는 서치어드바이저에 사이트와 사이트맵을
 * 제출하지 않으면 색인이 거의 되지 않습니다.
 */
export const SITE_VERIFICATION = {
  /**
   * **비워 두는 것이 맞습니다. 네이버는 HTML 파일 방식으로 인증했습니다.**
   *
   *   public/naver0a178f992d62cb9949c885e1ccf80a6c.html
   *
   * 이 파일이 사이트 루트에서 그대로 열려야 인증이 유지됩니다. `public/` 안의
   * 파일만 정적 내보내기 루트로 복사되므로 다른 폴더로 옮기지 마세요.
   * 내용이 한 줄뿐이고 확장자가 .html 이라 얼핏 쓰레기 파일로 보이지만,
   * 지우면 네이버 재검증에서 미인증으로 떨어져 수집이 멈춥니다.
   *
   * 파일 방식과 메타태그 방식은 코드 값이 서로 다릅니다. 파일명의 코드를
   * 여기에 옮겨 적지 마세요 — 검증되지 않는 엉뚱한 태그가 나갑니다.
   */
  naver: '',
  /**
   * 구글 서치콘솔 URL 접두어 속성 `https://www.dmns.co.kr` 의 HTML 태그 인증 값
   * (2026-12-13 등록). 지우면 재검증에서 소유권이 풀립니다.
   * 메타태그와 DNS TXT 를 함께 쓰면 중복이고 관리 지점만 늘어납니다.
   */
  google: 'E2sxPHYI2RwL9CTPdnQJAClUn2UDFfUOI8s1H8v1rH8',
} as const

export type SalesIqConfig = {
  /** 스크립트 URL 의 `?wc=` 값. 비면 위젯과 contact 카드가 렌더되지 않습니다. */
  widgetCode: string
  /** 쿼리스트링을 뺀 위젯 스크립트 URL. 데이터센터에 따라 도메인이 다릅니다. */
  scriptSrc: string
}

/**
 * Zoho SalesIQ 라이브 채팅 설정.
 *
 * 값을 받는 곳: SalesIQ 관리자 → Settings → Brands → Installation → Website.
 * 거기 표시되는 스니펫의 스크립트 `src` 에 두 값이 다 들어 있습니다.
 *
 * ```
 * src="https://salesiq.zohopublic.com/widget?wc=siq1730fe..."
 *      └────────── scriptSrc ──────────┘     └── widgetCode ──┘
 * ```
 *
 * **`scriptSrc` 는 대시보드에 적힌 값을 그대로 옮기세요.** Zoho 는 계정이
 * 속한 데이터센터마다 도메인이 다릅니다(`.com` / `.eu` / `.in` / `.com.au`
 * / `.jp` 등). 아래 값과 다르면 위젯이 조용히 뜨지 않고, 콘솔에도
 * 뚜렷한 오류가 남지 않아 원인 찾기가 번거롭습니다.
 *
 * 위젯 코드는 비밀이 아닙니다 — 브라우저에서 채팅을 띄우는 데 쓰이므로
 * 어차피 공개됩니다. 그래서 Cloudflare Secret 이 아니라 저장소에 둡니다.
 * 정적 내보내기라 빌드 시점에 값이 필요하기도 합니다.
 *
 * **비면 위젯도 contact 카드도 렌더되지 않습니다.** 붙지 않을 채팅을
 * 안내하지 않기 위한 의도적인 동작입니다.
 *
 * `as const` 를 쓰지 않는 이유는 STATIC_PAGES 와 같습니다 — 빈 문자열이
 * 리터럴 타입이 되면 `if (!widgetCode)` 이후가 도달 불가로 좁혀집니다.
 */
export const SALESIQ: SalesIqConfig = {
  /**
   * 비워 둡니다 — 이전 값은 lunarflux.ai 의 SalesIQ 계정 위젯이라, 그대로 두면
   * 이 사이트의 상담이 남의 계정 상담원에게 접수됩니다. DMN솔루션 명의로
   * SalesIQ 를 개설한 뒤 발급된 코드를 넣으세요.
   *
   * 비어 있는 동안에는 아래 ChatBot 이 상담 창구 역할을 합니다.
   */
  widgetCode: '',
  scriptSrc: 'https://salesiq.zohopublic.com/widget',
}

/**
 * 콘텐츠 최종 수정일 (`YYYY-MM-DD`). `sitemap.xml` 의 `lastmod` 기본값입니다.
 *
 * 예전에는 `app/sitemap.ts` 가 `new Date()` 를 써서, 배포할 때마다 21개 URL 이
 * 전부 "방금 수정됨" 으로 나갔습니다. 인계 노트만 고친 배포에도 그랬습니다.
 * 매번 바뀌는 `lastmod` 는 검색엔진이 아예 무시하게 되는 신호입니다.
 *
 * **문구나 서비스 내용을 고칠 때 함께 올리세요.** 리팩터링·설정 변경처럼
 * 방문자가 보는 내용이 그대로인 배포에서는 건드리지 않습니다.
 * 특정 페이지만 갱신됐다면 아래 `STATIC_PAGES.lastModified` 나
 * `ServiceData.updated` 로 그 페이지만 덮어쓰면 됩니다.
 */
export const CONTENT_LAST_MODIFIED = '2026-12-13'

export type StaticPage = {
  path: string
  priority: number
  /** 비우면 CONTENT_LAST_MODIFIED 를 씁니다. */
  lastModified?: string
}

/** 서비스 외 정적 페이지. 사이트맵과 canonical 이 같은 목록을 보게 둡니다. */
export const STATIC_PAGES: StaticPage[] = [
  { path: '/contact/', priority: 0.9 },
  // 사용자용 사이트맵. 전환 페이지가 아니라 우선순위는 낮게 둡니다.
  { path: '/sitemap-page/', priority: 0.4 },
]

export function pageCanonicalUrl(path: string): string {
  return `${SITE_ORIGIN}${path}`
}

