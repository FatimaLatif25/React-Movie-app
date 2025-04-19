import "../css/MovieCards.css"
import { useMovieContext } from "../contexts/MovieContext"
const MovieCards = ({ movie }) => {
  const {isFavourite, addToFavourite, removeToFavourite} = useMovieContext()
  // const favorite = isFavourite(movie.id)

    const favouriteMovies = () => {
      console.log("clicked")
    }
  return (
    <>
     <div className="movie-card">
       <div className="movie-poster">
         <img src= {`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt= {movie.title} />
         <div className="movie-overlay">
            <button className="favourite-btn" onClick={favouriteMovies}>
                🤍
            </button>
         </div>
       </div>
       <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split('-')[0]}</p>
       </div>
     </div>
    </>
  )
}

export default MovieCards