import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const Slider = ({ partners = [], blur = false }) => {
  return (
    <div className={`my-8 relative overflow-hidden py-5 ${blur ? "bg-[#E7EAED]" : "bg-[#E7EAED]"}`}>
      {/* Left Blur */}
      {blur && (
        <div className="pointer-events-none absolute left-0 top-0 h-full w-[50%] z-10 bg-gradient-to-r from-white via-transparent via-50% to-transparent" />
      )}
      {/* Right Blur */}
      {blur && (
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[50%] z-10 bg-gradient-to-l from-white via-transparent via-50% to-transparent" />
      )}
      <Swiper
        slidesPerView="auto"
        spaceBetween={20}
        loop={true}
        loopFillGroupWithBlank={true}  // Add this

        speed={2000}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        }}
        modules={[Autoplay]}
      >
        {partners.map((partner, index) => (
          <SwiperSlide key={index} className="w-auto!">
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-4.5 py-3"
            >
              <img src={partner.logo} alt={partner.name} />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div >
  );
};

export default Slider;