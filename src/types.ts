export type Genre =
  | "코미디"
  | "액션"
  | "공포"
  | "SF"
  | "판타지"
  | "애니메이션"
  | "로맨스";
export type AgeRating = "전체" | "12세" | "15세" | "성인";
export type ShowStatus = "상영중" | "개봉예정" | "상영종료";

export type Movie = {
  id: number;
  title: string;
  posterURL: string;
  stealcutURL: string;
  releaseYear: number;
  runtime: number;
  genre: Genre;
  status: ShowStatus;
  director: string;
  synopsis: string;
  cast: CastMember[];
  ageRating: AgeRating;
  reviews: Review[];
};

export type CastMember = {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
};

export type Review = {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

// 2차 미션 추가 타입: 서버 로딩 상태, 화면 전환 모드, 리뷰 작성 폼 입력값
export type LoadStatus = "loading" | "success" | "error";
export type ViewMode = "list" | "detail";
export type ReviewInput = {
  author: string;
  rating: number;
  comment: string;
};
