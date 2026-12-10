import { movies } from "../data/movies";
import { getAvgRating, getRunTime } from "../utils/movie";

function MovieInfo() {
  return (
    <section className="pt-10  pb-10 flex flex-col md:flex-row justify-left">
      <article className="mr-5 w-48 md:w-64 aspect-2/3 bg-white flex items-end">
        <h2 className="p-2">{movies[0].title}</h2>
      </article>
      <article className="flex justify-center flex-col gap-0.5 ">
        <div>
          <span>{movies[0].ageRating}</span>
          <span>{movies[0].status}</span>
        </div>
        <h1>{movies[0].title}</h1>
        <div>
          <span>{movies[0].releaseYear}</span>
          <span>{movies[0].genre}</span>
          <span>{getRunTime(movies[0].runtime)}</span>
        </div>
        <p>{movies[0].director}</p>
        <div>
          <span>{getAvgRating(movies[0].reviews)}</span>
          <span> / 5</span>
          <span> (리뷰 {movies[0].reviews.length}개)</span>
        </div>
      </article>
    </section>
  );
}

export default MovieInfo;
