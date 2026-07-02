"use client";
import { useRouter } from "next/navigation";
import { useTheme } from "../Context/ThemeContext";
import MovieDetails from "./MovieDetails";
import MovieFullDetail from "./MovieFullDetail";
const HomePage = ({
  titleQuery,
  movies,
  filtermovie,
  simillarMovie,
  currentPage,
  totalPages,
}) => {
  let { theme } = useTheme();
  const router = useRouter();

  const goToPage = (page) => {
    router.push(`/?page=${page}`);
  };
  return (
    <div className={`bg-${theme} d-flex flex-column pb-5`}>
      <div
        className={`bg-${theme} text-white py-5 px-md-3 px-0 w-100 d-flex flex-wrap row-cols-3 row-cols-sm-4 row-cols-md-5 row-cols-lg-6 row-cols-xl-6 p-3 gap-3 col-12 mx-auto justify-content-sm-center justify-content-center align-items-strech`}
      >
        {titleQuery ? (
          <div className="h-100 w-100">
            <MovieFullDetail {...filtermovie} simillar={simillarMovie} />
          </div>
        ) : (
          movies?.map((movie) => {
            return <MovieDetails {...movie} key={movie.id} />;
          })
        )}
      </div>
      <div className="d-flex justify-content-center gap-2 flex-wrap mt-4">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            className={`btn ${p === currentPage ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => goToPage(p)}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
