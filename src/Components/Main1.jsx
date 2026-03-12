import React from "react";

const Main1 = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center px-[20px] md:px-[40px] lg:px-[80px] py-[40px] lg:py-[10px] w-full min-h-[100vh] relative gap-[40px]">

      <div className="flex flex-col gap-[20px] md:gap-[30px] lg:gap-[40px] w-full lg:w-[50%] items-start">

        <h1 className="text-[32px] md:text-[42px] lg:text-[54px] font-bold text-[rgba(96,56,9,1)]">
          Discover the best coffee
        </h1>

        <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[rgba(112,112,112,1)] leading-[26px] md:leading-[30px] lg:leading-[34px]">
          Bean Scene is a coffee shop that provides you with quality coffee that
          helps boost your productivity and helps build your mood. Having a cup
          of coffee is good, but having a cup of real coffee is greater. There
          is no doubt that you will enjoy this coffee more than others you have
          ever tasted.
        </p>

        <button className="text-black bg-[rgba(249,192,106,1)] py-[8px] md:py-[10px] px-[18px] md:px-[20px] rounded-[24px] text-[14px] font-bold">
          Learn More
        </button>

      </div>

      <div className="w-full lg:w-auto flex justify-center">
        <img
          className="w-[250px] md:w-[350px] lg:w-[450px]"
          src="/stylized-cup-coffee-out-coffee-beans-flat-lay 1.png"
          alt="coffee"
        />
      </div>

      <img
        className="absolute left-0 bottom-0 w-[120px] md:w-[160px] lg:w-[200px]"
        src="/coffee_blast (4).png"
        alt=""
      />

    </div>
  );
};

export default Main1;