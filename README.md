# 웨얼황

로스트아크 황금어장이 지금 어느 해역에 떠 있고 얼마나 남았는지, 유저 제보로 실시간으로 보여주는 사이트입니다.

## 시작하기

Node.js 20.9 이상이 필요합니다.

```bash
npm install
npm run dev
```

http://localhost:3000 을 열면 루페온 지도로 이동합니다.

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 배포용 빌드와 타입 검사 |
| `npm run lint` | 코드 검사 |

## 폴더

| 위치 | 내용 |
| --- | --- |
| `app` | 페이지. `[server]`는 서버별 지도(`/lupeon` 등) |
| `components` | 화면 조각. 폴더마다 `index.tsx` |
| `stores` | Zustand store. 여러 컴포넌트가 함께 쓰는 화면 상태만 |
| `constants` | 서버 목록, 메뉴, 저장소 키 |
| `type` | 타입 |
| `utils` | 공통 함수 |

## 규칙

- 화면 문구는 "~해요" 말투로 씁니다.
- 색은 `app/globals.css`에 정한 `wh-` 이름(`bg-wh-card`, `text-wh-muted` 등)으로 씁니다.
- 서버에서 받은 제보는 store에 넣지 않습니다. 보고 있는 서버는 주소에서 읽습니다.
- API 키와 비밀 값은 `.env.local`에만 넣습니다. 이 파일은 Git에 올라가지 않습니다.
