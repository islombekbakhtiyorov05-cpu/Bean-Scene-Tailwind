import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";

const Main2 = () => {
  return (
    <div className="w-full px-[20px] md:px-[40px] lg:px-[80px] pb-[50px]">

      <div className="flex flex-col gap-[10px] md:gap-[20px] w-full items-center text-center">
        <h1 className="text-[32px] md:text-[42px] lg:text-[54px] font-bold text-[rgba(96,56,9,1)]">
          Enjoy a new blend of coffee style
        </h1>

        <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)] leading-[24px] md:leading-[30px] lg:leading-[34px]">
          Explore all flavours of coffee with us. There is always a new cup worth experiencing
        </p>
      </div>

      <Swiper
        loop={true}
        spaceBetween={30}
        navigation={true}
        modules={[Navigation]}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="w-full h-[75vh] mt-[40px] md:mt-[50px]"
      >

        {/* 1 */}
        <SwiperSlide>
          <div className="bg-[rgba(255,249,241,1)]">
            <img className="w-full" src="/Rectangle 7 (1).png" />
            <div className="flex flex-col items-center py-[20px] gap-[10px] pb-[40px] relative h-[180px]">
              <h3 className="text-[rgba(96,56,9,1)] text-[20px] md:text-[22px] font-bold">Cappuccino</h3>
              <p className="text-[14px] md:text-[16px]">Coffee 50% | Milk 50%</p>
              <span className="text-[rgba(96,56,9,1)] text-[16px] md:text-[18px] font-bold">$8.50</span>
              <button className="text-[14px] md:text-[16px] font-bold px-[18px] py-[8px] md:px-[20px] md:py-[10px] bg-[rgba(249,192,106,1)] rounded-[24px] absolute bottom-[-20px]">
                Order Now
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* 2 */}
        <SwiperSlide>
          <div className="bg-[rgba(255,249,241,1)]">
            <img className="w-full" src="/Rectangle 9 (1).png" />
            <div className="flex flex-col items-center py-[20px] gap-[10px] pb-[40px] relative h-[180px]">
              <h3 className="text-[rgba(96,56,9,1)] text-[20px] md:text-[22px] font-bold">Chai Latte</h3>
              <p className="text-[14px] md:text-[16px]">Coffee 50% | Milk 50%</p>
              <span className="text-[rgba(96,56,9,1)] text-[16px] md:text-[18px] font-bold">$8.50</span>
              <button className="text-[14px] md:text-[16px] font-bold px-[18px] py-[8px] md:px-[20px] md:py-[10px] bg-[rgba(249,192,106,1)] rounded-[24px] absolute bottom-[-20px]">
                Order Now
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* 3 */}
        <SwiperSlide>
          <div className="bg-[rgba(255,249,241,1)]">
            <img className="w-full" src="/Rectangle 11 (1).png" />
            <div className="flex flex-col items-center py-[20px] gap-[10px] pb-[40px] relative h-[180px]">
              <h3 className="text-[rgba(96,56,9,1)] text-[20px] md:text-[22px] font-bold">Macchiato</h3>
              <p className="text-[14px] md:text-[16px]">Coffee 50% | Milk 50%</p>
              <span className="text-[rgba(96,56,9,1)] text-[16px] md:text-[18px] font-bold">$8.50</span>
              <button className="text-[14px] md:text-[16px] font-bold px-[18px] py-[8px] md:px-[20px] md:py-[10px] bg-[rgba(249,192,106,1)] rounded-[24px] absolute bottom-[-20px]">
                Order Now
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* 4 */}
        <SwiperSlide>
          <div className="bg-[rgba(255,249,241,1)]">
            <img className="w-full" src="/Rectangle 13 (1).png" />
            <div className="flex flex-col items-center py-[20px] gap-[10px] pb-[40px] relative h-[180px]">
              <h3 className="text-[rgba(96,56,9,1)] text-[20px] md:text-[22px] font-bold">Expresso</h3>
              <p className="text-[14px] md:text-[16px]">Coffee 50% | Milk 50%</p>
              <span className="text-[rgba(96,56,9,1)] text-[16px] md:text-[18px] font-bold">$8.50</span>
              <button className="text-[14px] md:text-[16px] font-bold px-[18px] py-[8px] md:px-[20px] md:py-[10px] bg-[rgba(249,192,106,1)] rounded-[24px] absolute bottom-[-20px]">
                Order Now
              </button>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>

    </div>
  );
};

export default Main2;