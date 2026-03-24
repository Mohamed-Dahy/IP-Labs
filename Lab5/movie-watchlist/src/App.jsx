import { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);

  const addMovie = (movie) => {
    setMovies([...movies, { ...movie, id: Date.now() }]);
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((m) => m.id !== id));
  };

  return (
    <div className="container">
      <h1>🎬 Movie Watch List</h1>
      <MovieForm onAdd={addMovie} />
      <MovieList movies={movies} onDelete={deleteMovie} />
    </div>
  );
}

export default App;