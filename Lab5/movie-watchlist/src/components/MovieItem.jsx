function MovieItem({ movie, onDelete }) {
  const renderStars = (count) => {
    return "⭐".repeat(count);
  };

  return (
    <div className="movie-card">
      <h3>{movie.title}</h3>

      <p>{movie.review}</p>

      <p>{renderStars(movie.rating)}</p>

      <button onClick={() => onDelete(movie.id)}>Delete</button>
    </div>
  );
}

export default MovieItem;