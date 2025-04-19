import { use, useEffect, useState } from "react";
import MovieCards from "../components/MovieCards";
import { getPopularMovies, searchMovies } from "../services/api";
import "../css/Home.css";
const Home = () => {
  const [searchQuery, setsearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (error) {
        setError("Something getting wrong");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  //   const movies = [
  //     { id: 1, title: "A horror House", release_date: "1897" },
  //     { id: 2, title: "A haunted House", release_date: "1897" },
  //     { id: 3, title: "A deadbody House", release_date: "1991" },
  //     { id: 3, title: "A deadbody House", release_date: "1991" },
  //     { id: 3, title: "A deadbody House", release_date: "1991" },
  //     { id: 3, title: "A deadbody House", release_date: "1991" },
  //     { id: 3, title: "A deadbody House", release_date: "1991" },
  //   ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!searchQuery.trim()) return
    if(loading) return

    setLoading(true)
    try {
        const searchResult = await searchMovies(searchQuery)
        console.log("search---", searchMovies)
        setMovies(searchResult)
        setError(null)
    } catch (error) {
        console.log("Failed to Search")
    }
    finally{
     setLoading(false)
    }
  };
  return (
    <>
      <div className="home">
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            placeholder="serach movie name"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setsearchQuery(e.target.value)}
          />
          <button type="submit" className="search-button">
            search
          </button>
        </form>
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <div className="loading">Loading....</div>
        ) : (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCards movie={movie} key={movie.id} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
