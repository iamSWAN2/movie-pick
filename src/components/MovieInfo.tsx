import type { Movie } from "../types";
import { getAvgRating, getRunTime } from "../utils/movie";
import { getAgeRating } from "../utils/movie";

type Props = {
  infos: Movie;
};

function MovieInfo({ infos }: Props) {
  return (
    <section className="pt-10  pb-10 flex flex-col md:flex-row justify-start">
      <article className="mr-5 w-48 md:w-64 aspect-2/3 bg-white">
        <figure>
          <img src={infos.posterURL} alt={infos.title} />
        </figure>
      </article>
      <article className="flex justify-center flex-col gap-0.5 ">
        <div className="flex items-center gap-2">
          <span
            className={`font-bold text-white rounded-full px-3 py-1 
              ${getAgeRating(infos.ageRating)}`}
          >
            {infos.ageRating}
          </span>
          <span
            className={`font-bold text-white rounded-full px-3 py-1 
              ${
                infos.status === "상영중"
                  ? "bg-purple-600"
                  : infos.status === "상영종료"
                    ? "bg-black"
                    : "bg-orange-600"
              }`}
          >
            {infos.status}
          </span>
        </div>
        <h1>{infos.title}</h1>
        <div>
          <span>{infos.releaseYear}</span>
          <span>{infos.genre}</span>
          <span>{getRunTime(infos.runtime)}</span>
        </div>
        <p>{infos.director}</p>
        <div>
          <span>{getAvgRating(infos.reviews)}</span>
          <span> / 5</span>
          <span> (리뷰 {infos.reviews.length}개)</span>
        </div>
      </article>
    </section>
  );
}

export default MovieInfo;
