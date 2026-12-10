import type { Movie } from "../types";
import { getRunTime } from "../utils/movie";

type Props = {
  recMovies: Movie[];
};

function Recommended({ recMovies }: Props) {
  return (
    <section>
      <div>
        <h2>함께 보면 좋은 영화</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {recMovies.map((recMovie) => (
          <article key={recMovie.id}>
            <ul>
              <li>
                <figure>
                  <img
                    className="w-full h-36 sm:h-42 object-cover rounded-2xl"
                    src={recMovie.stealcutURL}
                    alt={recMovie.title}
                  />
                </figure>
              </li>
              <li>
                <div>
                  <h3>{recMovie.title}</h3>
                  <p>{`${recMovie.genre} * ${getRunTime(recMovie.runtime)}`}</p>
                </div>
              </li>
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Recommended;
