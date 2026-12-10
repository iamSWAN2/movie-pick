import type { CastMember } from "../types";

type Props = {
  cast: CastMember[];
};

function CastList({ cast }: Props) {
  return (
    <section>
      <h2>출연진</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {cast.map((member) => (
          <article key={member.id}>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CastList;
