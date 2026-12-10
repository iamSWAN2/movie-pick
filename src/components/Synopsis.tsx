import { movies } from "../data/movies";

function Synopsis() {
  const sysnobsis = movies[0].synopsis;
  return (
    <section>
      <h2>줄거리</h2>
      <p>{sysnobsis}</p>
    </section>
  );
}

export default Synopsis;
