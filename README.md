# [CH2] 미니 프로젝트 01 – MOVIE PICK (2차 미션) AX3기 서재홍

## 실행 방법

```sh
#1 백엔드 서버 실행 방법
cd kant-study/assignment/frontend/movie-pick/server

uv run python -m http.server 8000;

#2 프론트엔드 서버 실행방법
cd kant-study/assignment/frontend/movie-pick/

npm run dev

```

## 개발환경

Vite + React + TypeScript

## 스타일링

Tailwind CSS

## 프로젝트 목표

1. 영화 데이터를 Python 서버의 JSON에서 fetch로 불러오기
2. 영화 목록 화면 + 상세화면(한 페이지 안에서 전환)
3. 검색, 장르 필터, 찜하기 (새로고침해도 유지)
4. 리뷰 작성 폼 (평균 평점이 바로 갱신)

## 기본작업 체크사항

- [x] 환경 구성 (vite, react, typescript, Tailwind CSS 설치 및 적용)
- [x] types.ts에 타입 설계 (Union 3개, 객체 타입 3개)
- [] data/movies.ts에 데이터 구성 (영화 4편 데이터)
- [] 메인 영화의 출연진과 리뷰를 각각 3개 이상 작성
- [] utils/movie.ts에 함수 구현 (필수 함수 3개 구현 및 매개변수, 반환 타입 명시)
- [] components/, App.tsx에 컴포넌트 분리 (컴포넌트 5개 이상 및 조립)
- [] App.tsx는 컴포넌트 조립만 담당한다
- [] 상영시간, 평균평점, 등급 배지가 함수 결과로 표시
- [] 모든 필수 섹션이 구현되었고 반응형 레이아웃이 동작
- [] 각 컴포넌트에 화면 완성 (모든 섹션 및 반응형 배치)
- [] any 타입 사용하지 않기
- [] GitHub 저장소 링크와 데스크톱 전체 화면 스크린샷 준비
