import type { Movie } from "../types";
import { getRunTime } from "../utils/movie";

type Props = {
  movies: Movie[];
};

function RecommendedMovies({ movies }: Props) {
  return (
    <section>
      <div>
        <h2>함께 보면 좋은 영화</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {movies.map((movie) => (
          <article key={movie.id}>
            <ul>
              <li>
                <figure>
                  <img
                    className="w-full h-36 sm:h-42 object-cover rounded-2xl"
                    src={movie.stealcutURL}
                    alt={movie.title}
                  />
                </figure>
              </li>
              <li>
                <div>
                  <h3>{movie.title}</h3>
                  <p>{`${movie.genre} * ${getRunTime(movie.runtime)}`}</p>
                </div>
              </li>
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RecommendedMovies;
