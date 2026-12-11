import { useState, useEffect } from "react";
import type { Movie, LoadStatus } from "./types";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";

function App() {
  // 1. 서버에서 받아올 영화 목록과 불러오기 상태(loading / success / error) 선언
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  // 2. Python 서버(/api/movies.json)에서 영화 데이터를 비동기로 불러오는 함수
  async function loadView() {
    // 2-1. 요청 시작 시 상태를 로딩으로 전환
    setStatus("loading");
    try {
      // 2-2. Vite 프록시를 통해 최신 JSON 데이터 요청 (캐시 미사용)
      const res = await fetch("/api/movies.json", { cache: "no-store" });
      // 2-3. 404/500 등 비정상 응답은 fetch가 catch로 보내지 않으므로 직접 에러 발생
      if (!res.ok) {
        throw new Error("불러오기 실패");
      }
      // 2-4. 응답 본문을 Movie[] 타입으로 파싱 후 상태 갱신
      const data: Movie[] = await res.json();
      setMovies(data);
      setStatus("success");
    } catch {
      // 2-5. 서버 꺼짐, 네트워크 오류, 404, JSON 형식 오류 시 에러 상태로 전환
      setStatus("error");
    }
  }

  // 3. 화면이 처음 렌더링된 직후 딱 1번(빈 의존성 배열 []) 서버 데이터 요청
  useEffect(() => {
    loadView();
  }, []);

  const mainMovie = movies[0];
  return (
    <div className="min-h-screen bg-[#d7b4e1]">
      <Header />
      <main className="max-w-5xl mx-auto px-12 py-10 space-y-10">
        {/* 4. status 값에 따라 로딩 / 에러 / 성공 화면을 조건부 렌더링 */}
        {status === "loading" ? (
          <p>불러오는 중</p>
        ) : status === "error" ? (
          <p>영화를 불러오지 못했습니다.</p>
        ) : (
          <div>
            <MovieInfo movie={mainMovie} />
            <Synopsis synopsis={mainMovie.synopsis} />
            <CastList cast={mainMovie.cast} />
            <ReviewList reviews={mainMovie.reviews} />
            <RecommendedMovies
              movies={movies.filter((movie) => movie.id !== mainMovie.id)}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
