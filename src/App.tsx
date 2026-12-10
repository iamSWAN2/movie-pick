import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";

function App() {
  return (
    <div className="min-h-screen bg-[#d7b4e1]">
      <Header />
      <main className="max-w-5xl mx-auto px-12 py-10 space-y-10">
        <MovieInfo />
        <Synopsis />
        <CastList />
      </main>
    </div>
  );
}

export default App;
