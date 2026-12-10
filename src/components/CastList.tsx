import { movies } from "../data/movies";

function CastList() {
  const cast = movies[0].cast;
  return (
    <section>
      <h2>출연진</h2>
      <div className="flex justify-between">
        <article>
          <h3>{cast[0].name}</h3>
          <p>{cast[0].role}</p>
        </article>
        <article>
          <h3>{cast[1].name}</h3>
          <p>{cast[1].role}</p>
        </article>
        <article>
          <h3>{cast[2].name}</h3>
          <p>{cast[2].role}</p>
        </article>
      </div>
    </section>
  );
}

export default CastList;
