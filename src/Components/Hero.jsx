// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";

const Hero = () => {
  return (
    <Swiper
      loop={true}
      navigation={true}
      modules={[Navigation]}
      className="mySwiper"
    >
      <SwiperSlide
        className="bg-cover bg-center"
        style={{ backgroundImage: "url('/coffee_image (1).png')" }}
      >
        <div className="relative w-full h-[500px] md:h-[600px] lg:h-[685px] px-[20px] md:px-[40px] lg:px-[80px] flex items-center">
          
          <div className="z-[10] max-w-[600px]">
            <h2 className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-white font-medium">
              We’ve got your morning covered with
            </h2>

            <img
              className="mt-[20px] md:mt-[30px] lg:mt-[40px] w-[180px] sm:w-[220px] md:w-[260px]"
              src="/Coffee (1).png"
              alt="coffee"
            />

            <p className="text-white text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[24px] md:leading-[30px] lg:leading-[34px] mt-[20px] md:mt-[30px] lg:mt-[40px]">
              It is best to start your day with a cup of coffee. Discover the
              best flavours coffee you will ever have. We provide the best
              for our customers.
            </p>

            <button className="text-black bg-[rgba(249,192,106,1)] py-[8px] px-[18px] md:py-[10px] md:px-[20px] rounded-[24px] text-[14px] md:text-[16px] font-bold mt-[20px] md:mt-[30px] lg:mt-[40px]">
              Order Now
            </button>
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent"></div>
        </div>
      </SwiperSlide>
      <SwiperSlide
        className="bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.arla.com/recordid/3ECF2C99-E577-4FB7-945858476BC0EAF1/coffee-with-chocolate-milk.jpg?width=1200&height=630&mode=crop&format=jpg')" }}
      >
        <div className="relative w-full h-[500px] md:h-[600px] lg:h-[685px] px-[20px] md:px-[40px] lg:px-[80px] flex items-center">
          
          <div className="z-[10] max-w-[600px]">
            <h2 className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-white font-medium">
              We’ve got your morning covered with
            </h2>

            <img
              className="mt-[20px] md:mt-[30px] lg:mt-[40px] w-[180px] sm:w-[220px] md:w-[260px]"
              src="/Coffee (1).png"
              alt="coffee"
            />

            <p className="text-white text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[24px] md:leading-[30px] lg:leading-[34px] mt-[20px] md:mt-[30px] lg:mt-[40px]">
              It is best to start your day with a cup of coffee. Discover the
              best flavours coffee you will ever have. We provide the best
              for our customers.
            </p>

            <button className="text-black bg-[rgba(249,192,106,1)] py-[8px] px-[18px] md:py-[10px] md:px-[20px] rounded-[24px] text-[14px] md:text-[16px] font-bold mt-[20px] md:mt-[30px] lg:mt-[40px]">
              Order Now
            </button>
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent"></div>
        </div>
      </SwiperSlide>
      <SwiperSlide
        className="bg-cover bg-center"
        style={{ backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGF4c5WXul1QX0WimFKU7g7ZBQ-gHRfRRDuA&s')" }}
      >
        <div className="relative w-full h-[500px] md:h-[600px] lg:h-[685px] px-[20px] md:px-[40px] lg:px-[80px] flex items-center">
          
          <div className="z-[10] max-w-[600px]">
            <h2 className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] text-white font-medium">
              We’ve got your morning covered with
            </h2>

            <img
              className="mt-[20px] md:mt-[30px] lg:mt-[40px] w-[180px] sm:w-[220px] md:w-[260px]"
              src="/Coffee (1).png"
              alt="coffee"
            />

            <p className="text-white text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[24px] md:leading-[30px] lg:leading-[34px] mt-[20px] md:mt-[30px] lg:mt-[40px]">
              It is best to start your day with a cup of coffee. Discover the
              best flavours coffee you will ever have. We provide the best
              for our customers.
            </p>

            <button className="text-black bg-[rgba(249,192,106,1)] py-[8px] px-[18px] md:py-[10px] md:px-[20px] rounded-[24px] text-[14px] md:text-[16px] font-bold mt-[20px] md:mt-[30px] lg:mt-[40px]">
              Order Now
            </button>
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent"></div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Hero;