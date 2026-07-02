import MovieFullDetail from "@/src/Components/Modules/MovieFullDetail";
export async function generateStaticParams() {
  let res = await fetch("http://localhost:3000/api");
  let { movies } = await res.json();
  return movies.map((movie) => ({
    title: `${movie.title} | MovieHub `,
    description: `Watch ${movie.title} in HD quality on MovieHub. Full cast info, ratings, and more.`,
    keywords: `${movie.title}, watch movie online, MovieHub, HD streaming`,
    openGraph: {
      title: `${movie.title} | MovieHub`,
      description: `${movie.description}`,
    },
  }));
}
export async function generateMetadata({ params }) {
  let { title } = await params;
  let decodetitle = decodeURIComponent(title);
  let res = await fetch("http://localhost:3000/api");
  let { movies } = await res.json();
  let movie = movies.find((movie) => movie.title === decodetitle);
  return {
    title: `${movie?.title} | MovieHub`,
    description: `${movie?.title}`,
    keywords: `${movie?.title}`,
  };
}
export default async function MoviePage({ params }) {
  let { title } = await params;
  let decodetitle = decodeURIComponent(title);
  let res = await fetch("http://localhost:3000/api");
  let { movies } = await res.json();
  let movie = movies.find((item) => item.title === decodetitle);
  let simillar = movies.filter((item) => item.type === movie?.type && item.title !== movie.title);
  return (
    <>
      {movie && (
        <div className="my-0">
          <MovieFullDetail {...movie} simillar={simillar} />
        </div>
      )}
    </>
  );
}
