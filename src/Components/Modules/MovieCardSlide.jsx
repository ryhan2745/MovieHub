import Link from "next/link";
import { useTheme } from "../Context/ThemeContext";
import Image from "next/image";

const MovieCardSlide = ({
  id,
  title,
  genre,
  description,
  year,
  rating,
  poster,
}) => {
  let { theme, setTheme, changeTheme } = useTheme();
  return (
    <>
      <Link href={`/movies/${title}`} className="text-decoration-none">
        <div
          className={`mx-auto d-flex flex-column justify-content-center align-items-center py-2 px-2 rounded  border ${theme === "light" ? "border-secondary" : "border-white"} border-secondary bg-${theme} text-white col-12 m-3`}
        >
          <Image
            src={poster}
            alt={title}
            width={200}
            height={150}
            className="img-fluid m-3"
            style={{ height: "190px" }}
          />
          <p
            className={`${theme === "light" ? "text-dark" : "text-white"} fs-5`}
          >
            {title}
          </p>
          <p
            className={`${theme === "light" ? "text-dark" : "text-white"} fs-5`}
            style={{ fontSize: "20px" }}
          >
            genre : {genre}
          </p>
        </div>
      </Link>
    </>
  );
};
export default MovieCardSlide;
