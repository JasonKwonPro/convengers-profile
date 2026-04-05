// config/profile.ts

export const PROFILE_DATA = {
  // 1. 프로필 기본 정보
  name: "권중우",
  role: "CEO of Convengers",
  bio: "Building AI ecosystems that connect \n people, business, and cities.",
  badges: ["AI", "COMMUNITY", "B2B"],
  catchphrase: "Save the Job. Save the Asset. Save the World.",
  avatarImage: "/profile.png", // public 폴더 기준 이미지 경로

  // 2. 골든 CTA (가장 강조되는 버튼)
  cta: {
    title: "실시간 AI 인사이트 단톡방 입장",
    url: "https://open.kakao.com/o/gaQPZryh",
    iconImage: "/kakao.png", // 카카오톡 공식 로고
  },

  // 3. 비즈니스 카드 목록 (원하는 순서대로 추가/삭제/수정 가능)
  businesses: [
    {
      id: "convengers",
      title: "Convengers",
      description: "AI Ecosystem Builder",
      image: "/convengers.png", // 로고 이미지 (public 폴더 기준)
      url: "https://www.convenger.com",
      color: "from-gray-100 to-white", // 카드 로고 뒷 배경
      imagePadding: "p-[4px]", // 로고 여백 조절
      disabled: false,
    },
    {
      id: "solpclub",
      title: "SolpClub",
      description: "AI 실전 비즈니스 커뮤니티 및 교육 연결",
      image: "/solpclub.jpg",
      url: "https://www.solpclub.com",
      color: "from-blue-500 to-cyan-400",
      disabled: false,
    },
    {
      id: "axellent",
      title: "AXellent AI",
      description: "기업용 AX 전환 컨설팅 서비스",
      image: "/axellent.png",
      url: "https://www.axellent.ai",
      color: "from-purple-500 to-indigo-500",
      disabled: false,
    },
    {
      id: "gropost",
      title: "GroPost",
      description: "AI 콘텐츠 자동화 솔루션",
      iconName: "Zap", // lucide-react에서 가져올 아이콘 이름 (이미지가 없을 때)
      url: "#",
      badge: "2026.04 Launch",
      color: "from-gray-600 to-gray-800",
      disabled: true,
    },
  ],

  // 4. 소셜 미디어 링크 (Footer)
  socials: {
    instagram: "https://www.instagram.com/Convengers",
    threads: "https://threads.com/Convengers",
    youtube: "https://www.youtube.com/@Convengers",
    linkedin: "https://www.linkedin.com/in/convengers",
  },
  
  // 5. 카피라이트 
  copyright: {
    text: "Copyright © Convengers. All rights reserved.",
    url: "https://www.convenger.com"
  }
};
