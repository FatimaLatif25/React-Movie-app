import { createContext, useEffect, useState, useContext } from "react";
import Favourites from "../Pages/Favourties";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext)

//Anything inside the provider then provider will be treated as a children
export const MovieProvider = ({ children }) => {
  const [isFavourite, setFavourite] = useState([]);

  useEffect(() => {
    const storedFav = localStorage.getItem("favourites");
    if (storedFav) setFavourite(JSON.parse(storedFav));
  }, []);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(isFavourite));
  }, [isFavourite]);

  const addToFavourite = (movie) => {
    setFavourite((prev) => [...prev, movie]);
  };

  const removeToFavourite = (movieId) => {
    setFavourite((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const favourite = (movieId) => {
    setFavourite((prev) => prev.some((movie) => movie.id === movieId));
  };

  const value = {
    isFavourite,
    addToFavourite,
    removeToFavourite,
    favourite,
  };

  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};
