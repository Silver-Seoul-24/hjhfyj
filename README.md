# 요요 (yoyo) · 골목 빈자리 매칭 PWA

2026 서울 야간경제 활성화 해커톤 본선(트랙 01 골목 연결) MVP. Silver Seoul 24 팀 내부 저장소예요.

- 배포 주소: https://yoyo-golmok.vercel.app
- 로그인 없이 체험: 첫 화면 맨 아래 **로그인 없이 사장님 화면 체험하기 (시연)**
- 기준 문서: 본선 기획안 v3. 앱 규칙 요약은 [CLAUDE.md](CLAUDE.md), 작업 기록은 [작업-이어하기.md](작업-이어하기.md)

## 서비스 한 줄
골목 사장님이 빈 테이블과 기준 혜택을 담은 **매칭요청**을 먼저 보내면, 손님은 **가입 없이** 골라서 간다. 고르면 도보시간 + 5분 동안 자리를 잡아 두고(홀드), **QR 3중 인증**으로 도착을 확인한 뒤 사장님이 **착석 확인 · 혜택 드림**을 누른다. 원하는 곳이 없으면 **콜**(90초 역제안)을 보낸다. 서울시 실시간 도시데이터로 명소가 붐비면 손님에게 빈 골목을 보여 주고 사장님께 매칭요청을 권한다(혼잡 알림).

## 흐름
**주 흐름 · 매칭요청**
1. 사장님이 테이블, 기준 혜택, 한마디를 담은 매칭요청을 보내요 (15분 유효).
2. 손님이 앱을 열면 "사장님들의 매칭요청 · 추천순" 목록이 보여요.
3. 혜택 하나를 골라 수락하면 자리가 홀드돼요 (도보 시간 + 5분, 최대 15분).
4. 도착 인증: 일회용 토큰 + 매장 반경 50m(안 되면 4자리 코드) + 가게 QR.
5. 사장님이 **착석 확인 · 혜택 드림** → 손님이 **받았어요 / 아직이에요**.

**보조 흐름 · 콜**: 원하는 매칭요청이 없으면 콜 → 90초 안에 사장님 역제안 → 0건이면 15분 범위로 한 번 넓히고, 그래도 없으면 대체 목록.

## 무엇이 실제이고 무엇이 시연인지
| 기능 | 상태 |
|---|---|
| 로그인·가입, 콜 → 제안 → 수락 → 도착 코드 → 착석 | 팀 서버(`/api/*`)와 실제 연결. 폰 여러 대가 주고받음 |
| 매칭요청(사장님 먼저 보내기, 손님 목록·수락) | 폰 한 대 안 시연 모드. 서버 API 요청서: [docs/서버-매칭요청-API.md](docs/서버-매칭요청-API.md) |
| 서울시 실시간 도시데이터(혼잡도·상권·문화행사) | 실제 데이터 (`api/open/area.js`, `congestion.js`) |
| 생활인구·추정매출(상권 리포트) | 실제 데이터 (`api/open/insight.js`) |
| 사업자등록 진위확인 · 인허가 대조 | 실제 API (`api/open/biz.js`, `license.js`) |
| 사업자등록증 사진 읽기 | Gemini 무료 등급 → 안 되면 폰 안 tesseract (`api/open/bizocr.js`, `src/bizOcr.ts`) |
| 성인 인증, 결제·정산 | 시연용 (범위 밖) |

서버 연결이 안 되면(연결 실패·5xx) 자동으로 폰 안 시연 모드로 넘어가요.

## 데이터 출처
모두 화면을 열 때 공공 오픈 API를 바로 호출해요. 미리 모아 둔 자료는 없어요.

| 데이터 | 쓰는 곳 |
|---|---|
| 서울시 실시간 도시데이터 (OA-21285) | 명소 혼잡도, 인구 예측, 실시간 상권, 문화행사 → 손님 빈 골목 안내, 사장님 혼잡 알림 |
| 서울시 일반음식점 인허가 정보 (OA-23056) | 사장님 가입 때 영업 중 확인 |
| 서울시 행정동 생활인구 (OA-14991) | 상권 리포트 · 사람 많은 시간 |
| 서울시 상권분석서비스 추정매출 행정동 (OA-22175) | 상권 리포트 · 업종별 저녁·밤 매출 비중 |
| 국세청 사업자등록 진위확인 (공공데이터포털 15081808) | 사장님 가입 때 사업자 확인 |

## 실행
Node.js LTS 필요.

```powershell
npm ci
npm run dev -- --port 5180
```

- `/api/*`는 팀 서버로 넘어가요 (`vite.config.ts`, `vercel.json`).
- `/api/open/*`(서울시·공공데이터)은 버셀 함수라 로컬에서는 키가 없어 안 돼요. 이 화면들은 배포 주소에서 보세요.
- 타입 검사 `npx tsc --noEmit -p .` · 빌드 `npm run build`
- 배포(버셀): `npx --yes vercel@67.0.0 --prod --yes`

## 키
API 키는 버셀 환경변수에만 넣어요. 저장소에는 올리지 않아요. 이름은 [.env.example](.env.example) 참고: `SEOUL_API_KEY`, `DATA_GO_KR_KEY`, `GEMINI_API_KEY`, `VITE_TMAP_KEY`(선택).

## 폴더
| 경로 | 내용 |
|---|---|
| `src/Prototype.tsx` | 손님·사장님 화면과 흐름 거의 전부 |
| `src/rules.ts` | v3 규칙: 혜택 기준선 5~10%, 추천 점수, 공정 노출 |
| `src/live.ts` | 팀 서버 연결 |
| `src/prototype.css` | 화면 스타일 |
| `api/open/` | 버셀 함수: 서울시·공공데이터·OCR 프록시 |
| `docs/` | 서버 API 요청서, 진행 현황, 가게 인터뷰 폼, 데모영상 대본·프롬프트 |

## 사용한 그림 출처
- 카테고리 아이콘(`public/icons/`): Microsoft Fluent Emoji 3D, https://github.com/microsoft/fluentui-emoji (MIT License)
- 애니메이션(`public/lottie/`): LottieFiles 무료 애니메이션, Lottie Simple License. 색은 앱 강조색으로 바꿨어요.
  - Success Checkmark Circle Icon, Three Dots Pulse Loader, Star Favorite Icon (Tiana) · Notification Bell Ringing (Welusion) · Error UI micro-interaction (Zeltrium)
- 제목 글꼴: 검은고딕(Black Han Sans), Google Fonts, SIL Open Font License
- 지도: © OpenStreetMap 기여자
