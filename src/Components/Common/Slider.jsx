import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const Slider = (
  { partners = [], 
    blur = false,
  }) => {
  return (
    <div className={`mt-8 relative overflow-hidden ${blur ? "bg-transparent" : "bg-[#E7EAED]"}`}>

      {/* ✅ Left Blur */}
      {blur && (
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-[50%] z-10
          bg-linear-to-r 
          from-white 
          via-transparent
          via-50% 
          to-transparent"
        />
      )}

      {/* ✅ Right Blur */}
      {blur && (
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-[50%] z-10
          bg-linear-to-l 
          from-white 
          via-transparent
          via-50%
          to-transparent"
        />
      )}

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