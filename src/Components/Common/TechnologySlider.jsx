import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";

const TechnologySlider = ({ technology = [] }) => {
  return (
    <div className="mt-8">
      <Swiper
        modules={[Navigation, Autoplay]}
        slidesPerView={7}
        spaceBetween={5}
        loop={true}
        speed={2000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },

          500: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          640: {
            slidesPerView: 4,
            spaceBetween: 10,
          },

          1024: {
            slidesPerView: 6,
            spaceBetween: 10,
          },

          1440: {
            slidesPerView: 7,
            spaceBetween: 10,
          },
        }}
      >
        {technology.map((item, index) => (
          <SwiperSlide key={index} className="">
            
            <div className="flex flex-col items-center">
              
              {/* Card */}
              <div className="bg-white rounded-xl shadow-sm px-4 py-4 flex items-center justify-center w-40 h-40">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Title */}
              <p className="mt-2 text-sm font-medium text-secondary!">
                {item.title}
              </p>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TechnologySlider;