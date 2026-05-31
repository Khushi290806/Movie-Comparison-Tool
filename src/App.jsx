import { useEffect, useState } from "react";
import "./App.css";
import MovieCard from "./components/MovieCard";
import ComparisonTable from "./components/ComparisonTable";

const API_KEY = "ebe7b19d6c420cc85951e2139ad5468b";
const DISCOVER_URL = "https://api.themoviedb.org/3/discover/movie";
const SEARCH_URL = "https://api.themoviedb.org/3/search/movie";

function App() {
  const [movies, setMovies] = useState([]);
  const [slotA, setSlotA] = useState(null);
  const [slotB, setSlotB] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (query = "") => {
    setError("");
    setLoading(true);
    try {
      const endpoint = query.trim()
        ? `${SEARCH_URL}?api_key=${API_KEY}&query=${encodeURIComponent(query.trim())}`
        : `${DISCOVER_URL}?api_key=${API_KEY}`;
      const res = await fetch(endpoint);
      if (!res.ok) {
        throw new Error("Failed to load movies.");
      }
      const data = await res.json();
      setMovies(data?.results || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() === "") {
      fetchMovies();
    } else {
      fetchMovies(searchTerm.trim());
    }
  };

  const handleSelectMovie = (movie) => {
    if (slotA?.id === movie.id) {
      setSlotA(null);
      return;
    }
    if (slotB?.id === movie.id) {
      setSlotB(null);
      return;
    }
    if (!slotA) {
      setSlotA(movie);
      return;
    }
    if (!slotB) {
      setSlotB(movie);
      return;
    }
    setSlotB(movie);
  };

  const hasComparison = slotA && slotB;

  return (
    <div className="app">
      <header className="header">
        <h1>Movie Comparison Tool</h1>
      </header>
      <div className="panel">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button type="submit" className="action-button">
            Search
          </button>
        </form>

        <div className="slot-line">
          <div className="slot-pill">
            Compare Slot A: <span>{slotA ? slotA.title : "Empty"}</span>
            {slotA && (
              <button
                type="button"
                className="mini-clear"
                onClick={() => setSlotA(null)}
              >
                Clear
              </button>
            )}
          </div>
          <div className="vs">VS</div>
          <div className="slot-pill">
            Compare Slot B: <span>{slotB ? slotB.title : "Empty"}</span>
            {slotB && (
              <button
                type="button"
                className="mini-clear"
                onClick={() => setSlotB(null)}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {error && <p className="error">{error}</p>}
        {loading && <p className="status">Loading movies...</p>}
        {!loading && !error && movies.length === 0 && (
          <p className="status">No movies found.</p>
        )}

        <h2 className="section-title section-left">Trending Movies</h2>
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={handleSelectMovie}
              selectedSlot={
                slotA?.id === movie.id
                  ? "A"
                  : slotB?.id === movie.id
                    ? "B"
                    : null
              }
            />
          ))}
        </div>

        {hasComparison && <ComparisonTable movieA={slotA} movieB={slotB} />}
      </div>
    </div>
  );
}

export default App;
