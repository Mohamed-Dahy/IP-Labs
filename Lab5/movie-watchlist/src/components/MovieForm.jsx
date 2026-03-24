import { useState } from "react";

function MovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title) return;

    onAdd({ title, review, rating });

    setTitle("");
    setReview("");
    setRating(1);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Movie name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Your review"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        {[1,2,3,4,5].map((num) => (
          <option key={num} value={num}>
            {num} Stars
          </option>
        ))}
      </select>

      <button type="submit">Add Movie</button>
    </form>
  );
}

export default MovieForm;