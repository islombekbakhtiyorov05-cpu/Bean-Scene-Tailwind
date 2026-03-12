import React from "react";

const Amazing = () => {
  return (
    <div className="w-full py-[50px]">

      <div
        className="w-full min-h-[500px] md:min-h-[600px] bg-cover bg-center py-[40px] md:py-[50px] px-[20px] md:px-[40px] lg:px-[80px] flex flex-col lg:flex-row items-center justify-between gap-[40px] relative"
        style={{ backgroundImage: "url('/Group 36.png')" }}
      >

        <div className="w-full lg:w-[50%] text-center lg:text-left">

          <h1 className="text-[32px] md:text-[42px] lg:text-[54px] font-bold text-white">
            Get a chance to have an Amazing morning
          </h1>

          <p className="text-[16px] md:text-[18px] lg:text-[20px] text-white mt-[20px] md:w-[80%] lg:w-[60%]">
            We are giving you a one time opportunity to experience a better life with coffee.
          </p>

          <button className="text-[14px] md:text-[16px] font-bold px-[20px] py-[10px] bg-[rgba(249,192,106,1)] rounded-[24px] mt-[20px]">
            Order
          </button>

        </div>

        <div className="z-[10] flex justify-center w-full lg:w-auto">
          <img
            className="w-[220px] md:w-[300px] lg:w-[350px]"
            src="/cup.png"
            alt=""
          />
        </div>

        <img
          className="absolute right-0 bottom-0 w-[120px] md:w-[160px] lg:w-[200px]"
          src="/coffee_bean.png"
          alt=""
        />

      </div>

    </div>
  );
};

export default Amazing; 