const IMG_PATH = "https://image.tmdb.org/t/p/w1280";

function MovieCard({ movie, onSelect, selectedSlot }) {
  return (
    <div className="movie">
      <img
        src={
          movie.poster_path
            ? IMG_PATH + movie.poster_path
            : "https://via.placeholder.com/300x450"
        }
        alt={movie.title}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <span>{movie.vote_average}</span>
      </div>
      <button
        type="button"
        className="select-button"
        onClick={() => onSelect(movie)}
      >
        {selectedSlot
          ? `Selected in Slot ${selectedSlot}`
          : "Select for Compare"}
      </button>
    </div>
  );
}

export default MovieCard;
