import type { Movie } from "../types";

export const movies: Movie[] = [
  {
    id: 1,
    title: "인터스텔라",
    posterURL: "/poster/interstella.webp",
    stealcutURL: "/stealcut/s_interstella.webp",
    releaseYear: 2014,
    runtime: 169,
    genre: "SF",
    ageRating: "12세",
    status: "상영중",
    director: "크리스토퍼 놀란",
    synopsis:
      "세계 각국의 정부와 경제가 완전히 붕괴된 미래, 식량 부족으로 인류가 멸종 위기에 처한다. 전직 NASA 파일럿 쿠퍼는 인류가 살아갈 새로운 행성을 찾기 위해 가족을 뒤로하고 토성 근처에 열린 웜홀을 통과하는 우주 탐사에 나선다.",
    cast: [
      {
        id: 1,
        name: "매튜 매커너히",
        role: "쿠퍼",
        imageUrl: "https://placehold.co/200x200/1e293b/f8fafc?text=Cooper",
      },
      {
        id: 2,
        name: "앤 해서웨이",
        role: "아멜리아 브랜드",
        imageUrl: "https://placehold.co/200x200/1e293b/f8fafc?text=Brand",
      },
      {
        id: 3,
        name: "제시카 차스테인",
        role: "머피",
        imageUrl: "https://placehold.co/200x200/1e293b/f8fafc?text=Murph",
      },
      {
        id: 4,
        name: "마이클 케인",
        role: "브랜드 교수",
        imageUrl: "https://placehold.co/200x200/1e293b/f8fafc?text=Prof.+Brand",
      },
    ],
    reviews: [
      {
        id: 1,
        author: "우주덕후",
        rating: 5.0,
        comment:
          "인생 최고의 SF 영화입니다. 도킹 장면은 몇 번을 봐도 소름이 돋아요.",
        date: "2026-11-12",
      },
      {
        id: 2,
        author: "영화광민수",
        rating: 4.5,
        comment:
          "한스 짐머의 음악과 압도적인 영상미가 극장에서 볼 맛을 제대로 살려줍니다.",
        date: "2026-11-20",
      },
      {
        id: 3,
        author: "별빛여행자",
        rating: 4.8,
        comment: "과학적인 상상력 속에 뜨거운 가족애를 녹여낸 명작이에요.",
        date: "2026-12-01",
      },
      {
        id: 4,
        author: "시네마러버",
        rating: 4.7,
        comment:
          "긴 러닝타임이 전혀 지루하지 않고 마지막까지 몰입해서 봤습니다.",
        date: "2026-12-05",
      },
    ],
  },
  {
    id: 2,
    title: "너의 이름은",
    posterURL: "/poster/yourname.webp",
    stealcutURL: "/stealcut/s_yourname.webp",
    releaseYear: 2016,
    runtime: 106,
    genre: "애니메이션",
    ageRating: "12세",
    status: "상영종료",
    director: "신카이 마코토",
    synopsis:
      "도쿄에 사는 소년 타키와 시골 마을에 사는 소녀 미츠하는 어느 날부터 꿈속에서 서로의 몸이 뒤바뀌는 신기한 경험을 하게 된다. 메모를 남기며 가까워지던 두 사람은 점차 예상치 못한 운명과 마주하게 된다.",
    cast: [
      {
        id: 1,
        name: "카미키 류노스케",
        role: "타키",
        imageUrl: "https://placehold.co/200x200/312e81/e0e7ff?text=Taki",
      },
      {
        id: 2,
        name: "카미시라이시 모네",
        role: "미츠하",
        imageUrl: "https://placehold.co/200x200/312e81/e0e7ff?text=Mitsuha",
      },
      {
        id: 3,
        name: "나가사와 마사미",
        role: "오쿠데라 선배",
        imageUrl: "https://placehold.co/200x200/312e81/e0e7ff?text=Okudera",
      },
    ],
    reviews: [
      {
        id: 1,
        author: "노을감성",
        rating: 4.8,
        comment: "작화와 OST가 완벽하게 어우러져 여운이 오래 남습니다.",
        date: "2026-10-15",
      },
      {
        id: 2,
        author: "애니팬",
        rating: 4.5,
        comment: "황혼의 시간 장면은 애니메이션 역사에 남을 명장면이에요.",
        date: "2026-11-03",
      },
    ],
  },
  {
    id: 3,
    title: "타이타닉",
    posterURL: "/poster/titanic.webp",
    stealcutURL: "/stealcut/s_titanic.webp",
    releaseYear: 1997,
    runtime: 194,
    genre: "로맨스",
    ageRating: "15세",
    status: "상영종료",
    director: "제임스 카메론",
    synopsis:
      "1912년 대서양을 횡단하는 초호화 여객선 타이타닉호에서 자유로운 영혼의 화가 잭과 상류층 숙녀 로즈는 운명적인 사랑에 빠진다. 하지만 빙산과 충돌한 배가 침몰하기 시작하면서 두 사람의 사랑은 거대한 시련을 맞는다.",
    cast: [
      {
        id: 1,
        name: "레오나르도 디카프리오",
        role: "잭 도슨",
        imageUrl: "https://placehold.co/200x200/1e3a8a/dbeafe?text=Jack",
      },
      {
        id: 2,
        name: "케이트 윈슬렛",
        role: "로즈",
        imageUrl: "https://placehold.co/200x200/1e3a8a/dbeafe?text=Rose",
      },
      {
        id: 3,
        name: "빌리 제인",
        role: "칼 헉클리",
        imageUrl: "https://placehold.co/200x200/1e3a8a/dbeafe?text=Cal",
      },
    ],
    reviews: [
      {
        id: 1,
        author: "클래식러버",
        rating: 5.0,
        comment: "시대를 초월하는 최고의 로맨스이자 재난 영화입니다.",
        date: "2026-09-21",
      },
      {
        id: 2,
        author: "무비노트",
        rating: 4.7,
        comment: "3시간이 넘는 러닝타임이 순식간에 지나가는 압도적인 연출.",
        date: "2026-10-30",
      },
    ],
  },
  {
    id: 4,
    title: "인셉션",
    posterURL: "/poster/inception.webp",
    stealcutURL: "/stealcut/s_inception.webp",
    releaseYear: 2010,
    runtime: 148,
    genre: "액션",
    ageRating: "12세",
    status: "개봉예정",
    director: "크리스토퍼 놀란",
    synopsis:
      "타인의 꿈에 들어가 생각을 훔치는 특수 보안요원 돔 코브. 그는 모든 것을 되찾을 수 있는 마지막 기회로, 생각을 훔치는 것이 아니라 반대로 상대방의 머릿속에 새로운 생각을 심는 '인셉션' 작전에 도전한다.",
    cast: [
      {
        id: 1,
        name: "레오나르도 디카프리오",
        role: "돔 코브",
        imageUrl: "https://placehold.co/200x200/27272a/f4f4f5?text=Cobb",
      },
      {
        id: 2,
        name: "조셉 고든 레빗",
        role: "아서",
        imageUrl: "https://placehold.co/200x200/27272a/f4f4f5?text=Arthur",
      },
      {
        id: 3,
        name: "톰 하디",
        role: "임스",
        imageUrl: "https://placehold.co/200x200/27272a/f4f4f5?text=Eames",
      },
    ],
    reviews: [
      {
        id: 1,
        author: "팽이돌리기",
        rating: 4.9,
        comment: "꿈속의 꿈이라는 설정을 이렇게 치밀하게 풀어낸 게 놀라워요.",
        date: "2026-11-18",
      },
      {
        id: 2,
        author: "놀란팬",
        rating: 4.6,
        comment: "마지막 열린 결말 때문에 끝나고 나서도 한참 생각하게 됩니다.",
        date: "2026-12-02",
      },
    ],
  },
];
