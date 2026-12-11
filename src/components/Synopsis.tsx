// 부모(App)에서 줄거리 문자열(synopsis)만 Props로 전달받아 표시
type Props = {
  synopsis: string;
};

function Synopsis({ synopsis }: Props) {
  return (
    <section>
      <h2>줄거리</h2>
      <p>{synopsis}</p>
    </section>
  );
}

export default Synopsis;
