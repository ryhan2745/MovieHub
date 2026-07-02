"use client";
import { useFavourites } from "@/src/Components/Context/FavContext";
import { useTheme } from "@/src/Components/Context/ThemeContext";
import MovieDetails from "@/src/Components/Modules/MovieDetails";
import { useEffect, useState } from "react";
export default function FavouriteMovies() {
  let { theme, setTheme, changeTheme } = useTheme();
  let { favourites } = useFavourites();
  let [movies, setMovies] = useState([]);
  let GetMovies = async () => {
    try {
      const res = await fetch("http://localhost:3000/api");
      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }
      const { movies } = await res.json();
      setMovies(movies);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    GetMovies();
  });
  let favouriteMovies = movies.filter((movie) => favourites.includes(movie.id));
  if (favouriteMovies.length === 0) {
    return <h5>you dont have favourite movie</h5>;
  }
  return (
    <>
      <div
        className={`bg-${theme} text-white py-5 px-md-3 px-0 w-100 d-flex flex-wrap row-cols-3 row-cols-sm-4 row-cols-md-5 row-cols-lg-6 row-cols-xl-6 p-3 gap-3 col-12 mx-auto justify-content-sm-around justify-content-center align-items-strech`}
      >
        {favouriteMovies.map((movie) => (
          <MovieDetails key={movie.id} {...movie} />
        ))}
      </div>
    </>
  );
}
