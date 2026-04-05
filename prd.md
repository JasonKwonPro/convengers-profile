# [PRD] Convengers Nexus: 권중우 통합 허브 구축

## 1. 프로젝트 개요
* **프로젝트 이름**: Convengers Nexus (컨벤져스 넥서스)
* **한 줄 설명**: 컨벤져스 대표 권중우의 AI 교육, 커뮤니티, B2B 솔루션을 연결하는 통합 게이트웨이
* **유형**: 웹 기반 멀티링크 프로필 페이지 (Mobile-First Bio-link)
* **난이도**: 중 (Interactive Animation 및 Dark Mode 최적화)

## 2. 사용자 시나리오
* **대상 (Who)**: 인스타그램/쓰레드 콘텐츠를 통해 유입된 솔로프리너 및 기업 담당자
* **상황 (When)**: SNS 프로필 링크를 클릭하거나 대표의 공식 이력/활동 확인이 필요할 때
* **목적 (Why)**: 
    * 권중우 대표의 전문성 및 컨벤져스 브랜드 신뢰도 확인
    * 실시간 AI 인사이트를 얻기 위한 **단톡방 참여** (최우선 목표)
    * AX 컨설팅 문의 및 신규 AI 솔루션(GroPost) 정보 획득

## 3. 핵심 기능 목록

### 3.1 필수 기능 (Must-have)
1.  **Golden CTA 버튼**: '실시간 AI 인사이트 단톡방 입장' (상단 배치 및 Glow 효과)
2.  **브랜드 에코시스템 카드**:
    * **SolpClub**: AI 실전 비즈니스 커뮤니티 및 교육 연결
    * **AXellent AI**: 기업용 AX 전환 컨설팅 서비스 소개
    * **GroPost**: AI 콘텐츠 자동화 솔루션 (런칭 예정 표시)
3.  **멀티 소셜 커넥트**: 인스타, 쓰레드, 유튜브, 링크드인 하단 고정 아이콘
4.  **인터랙티브 프로필**: 권중우 대표 프로필 이미지 및 'CEO of Convengers' 타이틀

### 3.2 선택 기능 (Nice-to-have)
* **Future Dark 모드**: 시스템 설정과 무관하게 딥 네이비/블랙 테마 강제 적용

## 4. 기술 스택
* **Platform**: Framer (권장) 또는 Next.js
* **Styling**: Tailwind CSS (다크모드 최적화)
* **Animation**: Framer Motion (Glassmorphism 및 Floating 효과)

## 5. 화면 구성 (Wireframe)
* **[Top]**: 미세한 입자 애니메이션 배경 + 유리 질감 프로필 카드
* **[High Priority]**: '단톡방 입장' 버튼 (강렬한 일렉트릭 블루 발광 효과)
* **[Main Body]**: 3개의 비즈니스 카드 (솔프클럽, AXellent, GroPost) - 스크롤 시 순차적 등장
* **[Bottom]**: 소셜 아이콘 바 + Copyright © Convengers

## 6. 상세 기능 명세
* **F01. 단톡방 유도**: 버튼 상단에 "매일 업데이트되는 AI 비즈니스 인사이트 받기" 툴팁 노출
* **F02. 호버/터치 효과**: 카드 선택 시 배경 조명이 밝아지며 카드가 사용자 방향으로 살짝 기울어짐
* **F03. 런칭 예정 관리**: GroPost 카드는 클릭 비활성화 및 '2026.04 Launch' 텍스트 고정
* **F04. 퀵 네비게이션**: 모바일 브라우저 뷰포트에 꽉 차는 최적화된 레이아웃 제공

## 7. 디자인 가이드
* **Main Color**: `#0A0A0A` (Deep Black), `#0052FF` (Electric Blue)
* **Accent Color**: `#BC00FF` (Neon Purple)
* **Typography**: Pretendard (KR), Inter (EN)
* **Visual Key**: 고광택 유리 질감, 네온 그라데이션, 부드러운 물리 기반 애니메이션

## 8. 제약 사항
* **성능**: 첫 페이지 렌더링 1.5초 이내 (이미지 WebP 변환 필수)
* **호환성**: 인스타그램/쓰레드 인앱 브라우저에서 스크롤 끊김 현상 방지
* **SEO**: 카카오톡/SNS 공유 시 '컨벤져스 대표 권중우' 공식 프로필 이미지 자동 노출