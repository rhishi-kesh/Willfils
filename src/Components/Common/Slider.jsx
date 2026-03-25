import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const Slider = ({ partners = [] }) => {
  return (
    <div className="mt-8 bg-[#E7EAED]">
      <Swiper
        slidesPerView="auto"
        spaceBetween={20}
        loop={true}
        speed={2000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
      >
        {partners.map((logo, index) => (
          <SwiperSlide key={index} className="w-auto!">
            <div className="flex items-center justify-center px-4.5 py-3">
              <img
                src={logo}
                alt="partner"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;