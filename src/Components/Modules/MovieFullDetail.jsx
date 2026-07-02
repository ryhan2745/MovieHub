"use client";
import { FaHeart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import SwiperSimillar from "./SwiperSimillar";
import { useFavourites } from "../Context/FavContext";
import { useTheme } from "../Context/ThemeContext";
import Image from "next/image";
const MovieFullDetail = ({
  id,
  title,
  genre,
  year,
  rating,
  description,
  simillar,
  poster,
}) => {
  let { favourites, toggleFav } = useFavourites();
  let { theme, setTheme, changeTheme } = useTheme();
  return (
    <>
      <div className={`bg-${theme} col-12 w-100  py-5 `}>
        <div
          className={`bg-${theme} mx-auto d-flex flex-column justify-content-center align-items-center border ${theme === "light" ? "border-secondary" : "border-white"} p-2 rounded col-xl-3 col-lg-4 col-md-6 col-sm-8 col-11 m-3`}
        >
          <Image
            src={poster}
            alt={title}
            width={200}
            height={150}
            className="img-fluid m-3"
          />
          <h5 className={`${theme === "light" ? "text-dark" : "text-white"}`}>
            {title}
          </h5>
          <h6 className={`${theme === "light" ? "text-dark" : "text-white"}`}>
            genre : {genre}
          </h6>
          <p className={`${theme === "light" ? "text-dark" : "text-white"}`}>
            description : {description}
          </p>
          <p className={`${theme === "light" ? "text-dark" : "text-white"}`}>
            rating : {rating}
          </p>
          <p className={`${theme === "light" ? "text-dark" : "text-white"}`}>
            year : {year}
          </p>
          <button
            onClick={() => toggleFav(id)}
            className="btn p-3 rounded-4 shadow-lg"
          >
            {favourites.includes(id) ? (
              <FaHeart color="red" size={24} />
            ) : (
              <CiHeart
                color={`${theme === "light" ? "black" : "white"}`}
                size={24}
              />
            )}
          </button>
        </div>
        <SwiperSimillar simillar={simillar} />
      </div>
    </>
  );
};
export default MovieFullDetail;
