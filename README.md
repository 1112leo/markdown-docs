# Markdown Viewer

Markdown 문서를 웹페이지로 렌더링하는 경량 정적 웹 템플릿입니다.

[zero-md](https://github.com/zerodevx/zero-md)를 기반으로 하며,
별도의 빌드 과정이나 패키지 설치 없이 사용할 수 있습니다.

## 주요 특징

- Markdown 문서 렌더링
- 별도의 빌드 및 패키지 설치 불필요
- CSS를 통한 스타일 커스터마이징
- JavaScript를 통한 기능 확장
- 정적 웹 호스팅 지원

## 파일 구조

```text
.
├── index.html    # 웹페이지 진입점
├── style.css     # 사용자 정의 스타일
├── script.js     # 사용자 정의 스크립트
├── docs.md       # 렌더링할 Markdown 문서
└── README.md     # 프로젝트 설명
```

## 사용 방법

1. 프로젝트를 다운로드하거나 복제합니다.
2. `docs.md`에 표시할 문서를 작성합니다.
3. `style.css`와 `script.js`를 필요에 따라 수정합니다.
4. 로컬 웹 서버를 실행하거나 정적 웹 호스팅에 배포합니다.

### 로컬 실행

VS Code의 Live Server 확장 프로그램을 사용하거나,
Python이 설치된 환경에서 다음 명령어를 실행합니다.

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`에 접속합니다.

## 기술 스택

- HTML5
- CSS3
- JavaScript
- Markdown
- zero-md v3

## 의존성

zero-md는 CDN을 통해 불러오므로 기본 구성에서는
인터넷 연결이 필요합니다.