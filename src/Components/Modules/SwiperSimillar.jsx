import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "../css/style.css";
// import required modules
import { FreeMode } from "swiper/modules";
import MovieCardSlide from "./MovieCardSlide";
import { useTheme } from "../Context/ThemeContext";
const SwiperSimillar = ({ simillar }) => {
  let { theme, setTheme, changeTheme } = useTheme();
  return (
    simillar && (
      <>
        <h6
          className={` px-md-5 px-3 fs-5 ${theme === "light" ? "text-dark" : "text-white"}`}
        >
          other {`${simillar[0].type}`}s:
        </h6>
        <Swiper
          slidesPerView={2}
          spaceBetween={0}
          freeMode={true}
          breakpoints={{
            576: {
              slidesPerView: 3,
              spaceBetween: 0,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 5,
            },
            992: {
              slidesPerView: 5,
              spaceBetween: 5,
            },
            1200: {
              slidesPerView: 6,
              spaceBetween: 0,
            },
          }}
          pagination={{
            clickable: true,
          }}
          modules={[FreeMode]}
          className={`mySwiper border rounded col-11 mx-auto ${theme === "light" ? "border-secondary" : "border-white"}`}
        >
          {simillar.map((movie) => (
            <SwiperSlide className="m-3" key={movie.id}>
              <MovieCardSlide {...movie} />
            </SwiperSlide>
          ))}
        </Swiper>
      </>
    )
  );
};
export default SwiperSimillar;
