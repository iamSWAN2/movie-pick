import { movies } from "./data/movies";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import Recommended from "./components/RecommendedMovies";

function App() {
  const mainMovie = movies[0];
  return (
    <div className="min-h-screen bg-[#d7b4e1]">
      <Header />
      <main className="max-w-5xl mx-auto px-12 py-10 space-y-10">
        <MovieInfo infos={mainMovie} />
        <Synopsis />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <Recommended
          recMovies={movies.filter((movies) => movies.id !== mainMovie.id)}
        />
      </main>
    </div>
  );
}

export default App;
