import AppHeader from "./AppHeader";
import MovieCard from "./MovieCard";
import LikeCounter from "./LikeCounter";

function App() {
  return (
    <div>
      <AppHeader />

      <MovieCard
        title="Inception"
        year={2010}
        genre="Sci-Fi"
        isWatched={true}
      />

      <MovieCard
        title="Avengers: Endgame"
        year={2019}
        genre="Action"
        isWatched={true}
      />

      <MovieCard
        title="Interstellar"
        year={2014}
        genre="Adventure"
        isWatched={false}
      />

      <LikeCounter />
    </div>
  );
}

export default App;