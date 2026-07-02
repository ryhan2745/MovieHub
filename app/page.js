import HomePage from "@/src/Components/Modules/HomePage";
export const metadata = {
  title: "MovieHub | Watch Movies & TV Series Online in HD",
  description:
    "Stream the latest movies and TV series in HD quality on MovieHub. Full cast info, ratings, and more.",
  keywords:
    "watch movies online, HD streaming, TV series, MovieHub, movie database",
  openGraph: {
    title: "MovieHub | Watch Movies & TV Series Online",
    description: "Stream the best movies & series in HD quality on MovieHub.",
    type: "website",
  },
};
export default async function Home({ searchParams }) {
  try {
    const res = await fetch("http://localhost:3000/api");
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    const { movies } = await res.json();
    let params = await searchParams;
    let titleQuery = params?.title || "";
    let filtermovie =
      titleQuery &&
      movies.find(
        (item) => item.title.toLowerCase() === titleQuery.toLowerCase(),
      );
    let simillarMovie =
      titleQuery &&
      movies.filter(
        (item) =>
          item.type === filtermovie?.type && item.title !== filtermovie.title,
      );
    // Pagination
    const page = Number(params?.page) || 1;
    const limit = 8;
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedMovies = movies.slice(start, end);
    const totalPages = Math.ceil(movies.length / limit);
    
    return (
      <HomePage
        titleQuery={titleQuery}
        movies={paginatedMovies}
        filtermovie={filtermovie}
        simillarMovie={simillarMovie}
        currentPage={page}
        totalPages={totalPages}
      />
    );
  } catch (error) {
    console.error("Page Error:", error);
    return (
      <div className="d-flex bg-danger p-4 justify-content-center">
        <h1 className="text-white">خطا در دریافت داده‌ها</h1>
      </div>
    );
  }
}
