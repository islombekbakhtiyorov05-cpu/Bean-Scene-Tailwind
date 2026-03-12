import React from "react";

const Different = () => {
  return (
    <div className="w-full px-[20px] md:px-[40px] lg:px-[80px] py-[50px] pb-[120px] md:pb-[150px] relative">

      {/* TITLE */}
      <div className="flex flex-col gap-[10px] md:gap-[20px] w-full items-center text-center">
        <h1 className="text-[32px] md:text-[42px] lg:text-[54px] font-bold text-[rgba(96,56,9,1)]">
          Why are we different?
        </h1>

        <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)] leading-[24px] md:leading-[30px] lg:leading-[34px]">
          We don’t just make your coffee, we make your day!
        </p>
      </div>

      {/* CARDS */}
      <div className="w-full mt-[40px] md:mt-[50px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">

        <div className="flex flex-col items-center bg-[rgba(255,238,216,1)] py-[30px] md:py-[40px] gap-[30px]">
          <img src="/coffee-beans 1.png" alt="" />

          <div className="flex flex-col items-center">
            <h2 className="text-[22px] md:text-[26px] lg:text-[28px] font-bold text-[rgba(96,56,9,1)] text-center">
              Supreme Beans
            </h2>

            <p className="text-center text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)] w-[80%]">
              Beans that provides great taste
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center bg-[rgba(255,238,216,1)] py-[30px] md:py-[40px] gap-[30px]">
          <img src="/coffee-beans 1.png" alt="" />

          <div className="flex flex-col items-center">
            <h2 className="text-[22px] md:text-[26px] lg:text-[28px] font-bold text-[rgba(96,56,9,1)] text-center">
              High Quality
            </h2>

            <p className="text-center text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)] w-[80%]">
              We provide the highest quality
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center bg-[rgba(255,238,216,1)] py-[30px] md:py-[40px] gap-[30px]">
          <img src="/coffee-beans 1.png" alt="" />

          <div className="flex flex-col items-center">
            <h2 className="text-[22px] md:text-[26px] lg:text-[28px] font-bold text-[rgba(96,56,9,1)] text-center">
              Extraordinary
            </h2>

            <p className="text-center text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)] w-[80%]">
              Coffee like you have never tasted
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center bg-[rgba(255,238,216,1)] py-[30px] md:py-[40px] gap-[30px]">
          <img src="/coffee-beans 1.png" alt="" />

          <div className="flex flex-col items-center">
            <h2 className="text-[22px] md:text-[26px] lg:text-[28px] font-bold text-[rgba(96,56,9,1)] text-center">
              Affordable
            </h2>

            <p className="text-center text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)] w-[80%]">
              Our prices are easy to afford
            </p>
          </div>
        </div>

      </div>

      {/* BOTTOM TEXT */}
      <div className="flex flex-col gap-[15px] md:gap-[20px] w-full items-center mt-[50px] text-center">

        <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)]">
          Great ideas start with great coffee, Lets help you achieve that
        </p>

        <h2 className="text-[32px] md:text-[42px] lg:text-[54px] font-bold text-[rgba(96,56,9,1)]">
          Get started today.
        </h2>

        <button className="text-[14px] md:text-[16px] font-bold px-[20px] py-[10px] bg-[rgba(249,192,106,1)] rounded-[24px]">
          Join Us
        </button>

      </div>

      <img
        className="absolute right-0 top-[-40px] w-[120px] md:w-[160px] lg:w-[200px]"
        src="/coffee_blast (2).png"
        alt=""
      />

    </div>
  );
};

export default Different;