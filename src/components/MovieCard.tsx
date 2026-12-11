import type { Movie } from "../types";
import { getRunTime, getAvgRating } from "../utils/movie";

// 1. 부모(MovieList)에서 영화 1편 객체(Movie)를 전달받기 위한 Props 타입 정의
type Props = {
  movie: Movie;
};

// 2. 영화 목록 화면에 표시될 개별 영화 카드 1장 컴포넌트
function MovieCard({ movie }: Props) {
  return (
    <article>
      {/* 2-1. 상단 포스터 이미지 영역 */}
      <div>
        <figure>
          <img src={movie.posterURL} alt={movie.title} />
        </figure>
        <h3>{movie.title}</h3>
      </div>

      {/* 2-2. 하단 영화 제목, 장르·상영시간, 평균 평점 영역 */}
      <div>
        <h3>{movie.title}</h3>
        <p>
          {movie.genre}
          {getRunTime(movie.runtime)}
        </p>
        <div>
          {/* TODO: getAvgRating(movie.reviews) 전달 및 리뷰 0개일 때 "리뷰 없음" 분기 추가 예정 */}
          <p>{getAvgRating()}</p>
          {/* TODO: 6단계 찜하기 하트 버튼 추가 예정 */}
          <p></p>
        </div>
      </div>
    </article>
  );
}

// 3. MovieList에서 가져다 쓸 수 있도록 기본 내보내기
export default MovieCard;
