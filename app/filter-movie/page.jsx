"use client";
import { useTheme } from "@/src/Components/Context/ThemeContext";
import useLocalStorage from "@/src/Components/Hooks/useLocalStorage";
import MovieDetails from "@/src/Components/Modules/MovieDetails";
import { useEffect, useState } from "react";

export default function FilterMovies() {
  let { theme, setTheme, changeTheme } = useTheme();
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
  }, []);
  let [genre, setGenre] = useLocalStorage("selectedGenre", "All");
  let [type, setType] = useLocalStorage("selectedtype", "All");
  let [rating, setRating] = useLocalStorage("selectedrating", "All");
  let filteredMovies = movies.filter((movie) => {
    let genreMatch = genre === "All" || movie.genre?.includes(genre);
    let typeMatch = type === "All" || movie.type?.includes(type);
    let ratingMatch = rating === "All" || movie.rating > rating;
    return genreMatch && typeMatch && ratingMatch;
  });
  return (
    <>
      <div className={`mx-auto bg-${theme} w-100 p-3 d-flex flex-column`}>
        <h6> find your movie easily : </h6>
        <div className="row flex-column justify-content-betwee align-items-start col-10 col-xl-2 col-sm-6 col-md-4 col-lg-3 gap-3 px-5">
          <select
            className="p-1 rounded"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Action">Action</option>
            <option value="Drama">Drama</option>
            <option value="Comedy">Comedy</option>
          </select>
          <select
            className="p-1 rounded"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="All">All</option>
            <option value="movie">Movie</option>
            <option value="series">Series</option>
            <option value="animation">Animation</option>
          </select>
          <select
            className="p-1 rounded"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="All">All</option>
            <option value="9">9</option>
            <option value="8">8</option>
            <option value="7">7</option>
          </select>
        </div>
        <div
          className={`bg-${theme} text-white py-5 px-md-3 px-0 w-100 d-flex flex-wrap row-cols-3 row-cols-sm-4 row-cols-md-5 row-cols-lg-6 row-cols-xl-6 p-3 gap-3 col-12 mx-auto justify-content-sm-around justify-content-center align-items-strech`}
        >
          {filteredMovies.map((movie) => (
            <MovieDetails key={movie.id} {...movie} />
          ))}
        </div>
      </div>
    </>
  );
}
