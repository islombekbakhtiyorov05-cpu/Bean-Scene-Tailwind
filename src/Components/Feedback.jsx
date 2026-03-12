import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { Navigation, Autoplay } from "swiper/modules";

const Feedback = () => {
  return (
    <div className="py-[50px] px-[20px] md:px-[60px] lg:px-[120px] min-h-screen w-full relative pt-[120px]">

      <div className="flex flex-col gap-[10px] items-center text-center">

        <h1 className="text-[32px] md:text-[42px] lg:text-[54px] font-bold text-[rgba(96,56,9,1)]">
          Our coffee perfection feedback
        </h1>

        <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)]">
          Our customers has amazing things to say about us
        </p>

      </div>

      <Swiper
        loop={true}

        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}

        modules={[Navigation, Autoplay]}

        navigation={{
          prevEl: ".prev-btn",
          nextEl: ".next-btn",
        }}

        className="mySwiper mt-[60px]"
      >

        <SwiperSlide>

          <div className="flex flex-col items-center py-[20px] px-[20px] md:px-[60px] lg:px-[80px] bg-[rgba(255,249,241,1)] min-h-[420px] relative mt-[50px] text-center">

            <img src="/“.png" alt="" />

            <p className="text-[16px] md:text-[18px] text-[rgba(112,112,112,1)] leading-[32px] mt-[30px]">

              Lorem Ipsum is simply dummy text of the printing and typesetting industry...

            </p>

            <h2 className="text-[rgba(96,56,9,1)] text-[24px] md:text-[32px] font-bold mt-[30px]">
              Jonny Thomas
            </h2>

            <p className="text-[16px] md:text-[20px] text-[rgba(112,112,112,1)]">
              Project Manager
            </p>

            <div className="mt-[20px]">
              <img className="w-[80px] md:w-[120px]" src="/Rectangle 9 (2).png" alt="" />
            </div>

          </div>

        </SwiperSlide>
        <SwiperSlide>

          <div className="flex flex-col items-center py-[20px] px-[20px] md:px-[60px] lg:px-[80px] bg-[rgba(255,249,241,1)] min-h-[420px] relative mt-[50px] text-center">

            <img src="/“.png" alt="" />

            <p className="text-[16px] md:text-[18px] text-[rgba(112,112,112,1)] leading-[32px] mt-[30px]">

              Lorem Ipsum is simply dummy text of the printing and typesetting industry...

            </p>

            <h2 className="text-[rgba(96,56,9,1)] text-[24px] md:text-[32px] font-bold mt-[30px]">
              Jonny Thomas
            </h2>

            <p className="text-[16px] md:text-[20px] text-[rgba(112,112,112,1)]">
              Project Manager
            </p>

            <div className="mt-[20px]">
              <img className="w-[80px] md:w-[120px]" src="/Rectangle 9 (2).png" alt="" />
            </div>

          </div>

        </SwiperSlide>
        <SwiperSlide>

          <div className="flex flex-col items-center py-[20px] px-[20px] md:px-[60px] lg:px-[80px] bg-[rgba(255,249,241,1)] min-h-[420px] relative mt-[50px] text-center">

            <img src="/“.png" alt="" />

            <p className="text-[16px] md:text-[18px] text-[rgba(112,112,112,1)] leading-[32px] mt-[30px]">

              Lorem Ipsum is simply dummy text of the printing and typesetting industry...

            </p>

            <h2 className="text-[rgba(96,56,9,1)] text-[24px] md:text-[32px] font-bold mt-[30px]">
              Jonny Thomas
            </h2>

            <p className="text-[16px] md:text-[20px] text-[rgba(112,112,112,1)]">
              Project Manager
            </p>

            <div className="mt-[20px]">
              <img className="w-[80px] md:w-[120px]" src="/Rectangle 9 (2).png" alt="" />
            </div>

          </div>

        </SwiperSlide>

      </Swiper>

      <button className="prev-btn absolute left-[10px] md:left-[40px] top-[55%] z-10">

        <ArrowLeft
          className="p-[10px] bg-[rgba(249,192,106,1)] rounded-[10px]"
          size={40}
          color="black"
        />

      </button>

      <button className="next-btn absolute right-[10px] md:right-[40px] top-[55%] z-10">

        <ArrowRight
          className="p-[10px] bg-[rgba(249,192,106,1)] rounded-[10px]"
          size={40}
          color="black"
        />

      </button>

      <img
        className="absolute right-0 top-[150px] w-[80px] md:w-[140px]"
        src="/coffee_blast (2).png"
        alt=""
      />

      <img
        className="absolute left-0 bottom-[20px] w-[80px] md:w-[140px]"
        src="/coffee_blast (3).png"
        alt=""
      />

    </div>
  );
};

export default Feedback;