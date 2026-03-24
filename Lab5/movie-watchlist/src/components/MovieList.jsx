import MovieItem from "./MovieItem";

function MovieList({ movies, onDelete }) {
  return (
    <div>
      {movies.length === 0 && <p>No movies yet</p>}

      {movies.map((movie) => (
        <MovieItem key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default MovieList;