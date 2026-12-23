# 모바일 명함 · 강지명 (Corelink)

명함 화면은 https://corelink-site.vercel.app/card/ 에 있다. 이 저장소가 하는 일은 두 가지다.

1. GitHub Pages 에 새 명함 주소로 보내는 이동 페이지와 `card.vcf` 를 배포한다.
2. 인쇄용 종이 명함을 만든다 (`npm run print`).

`src/` 의 명함 화면 소스는 남아 있지만 `index.html` 이 불러오지 않는다.

## 개발

```bash
npm install
npm run dev
```

콘텐츠 수정은 `src/data/profile.ts` 한 곳에서 한다. 자세한 규칙은 `CLAUDE.md` 참고.

## 라이선스

MIT
