import Link from "next/link";
import { useTheme } from "../Context/ThemeContext";
import Image from "next/image";
const MovieDetails = ({
  id,
  poster,
  title,
  genre,
  description,
  rating,
  year,
}) => {
  let { theme, setTheme, changeTheme } = useTheme();
  return (
    <>
      <Link
        href={`/movies/${encodeURIComponent(title)}`}
        className={`text-decoration-none align-items-center border ${theme === "light" ? "border-secondary" : "border-white"} p-3 rounded`}
      >
        <div className="d-flex flex-column justify-content-center align-items-center text-white ">
          <Image
            src={poster}
            alt={title}
            width={200}
            height={150}
            className="img-fluid m-3 h-auto w-75"
          />
          <p
            className={`text-center fs-6 ${theme === "light" ? "text-dark" : "text-white"}`}
          >
            {title}
          </p>
        </div>
      </Link>
    </>
  );
};
export default MovieDetails;
