import type { Movie } from "../types";
import { getAvgRating, getRunTime } from "../utils/movie";
import { getAgeRating } from "../utils/movie";

type Props = {
  movie: Movie;
};

function MovieInfo({ movie }: Props) {
  return (
    <section className="pt-10  pb-10 flex flex-col md:flex-row justify-start">
      <article className="mr-5 w-48 md:w-64 aspect-2/3 bg-white">
        <figure>
          <img src={movie.posterURL} alt={movie.title} />
        </figure>
      </article>
      <article className="flex justify-center flex-col gap-0.5 ">
        <div className="flex items-center gap-2">
          <span
            className={`font-bold text-white rounded-full px-3 py-1 
              ${getAgeRating(movie.ageRating)}`}
          >
            {movie.ageRating}
          </span>
          <span
            className={`font-bold text-white rounded-full px-3 py-1 
              ${
                movie.status === "상영중"
                  ? "bg-purple-600"
                  : movie.status === "상영종료"
                    ? "bg-black"
                    : "bg-orange-600"
              }`}
          >
            {movie.status}
          </span>
        </div>
        <h1>{movie.title}</h1>
        <div>
          <span>{movie.releaseYear}</span>
          <span>{movie.genre}</span>
          <span>{getRunTime(movie.runtime)}</span>
        </div>
        <p>{movie.director}</p>
        <div>
          <span>{getAvgRating(movie.reviews)}</span>
          <span> / 5</span>
          <span> (리뷰 {movie.reviews.length}개)</span>
        </div>
      </article>
    </section>
  );
}

export default MovieInfo;
