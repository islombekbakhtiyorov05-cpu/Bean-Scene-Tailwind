import React from "react";

const Footer = () => {
  return (
    <div className="w-full pt-[80px] relative">

      {/* Subscribe Section */}

      <div
        className="w-full bg-cover bg-center min-h-[320px] flex flex-col items-center justify-center py-[60px] px-[20px]"
        style={{ backgroundImage: "url('/Group 36.png')" }}
      >

        <div className="text-center">

          <h1 className="text-white text-[30px] md:text-[40px] lg:text-[54px] font-bold">
            Subscribe to get the Latest News
          </h1>

          <p className="text-[16px] md:text-[20px] text-white mt-[10px]">
            Don’t miss out on our latest news, updates, tips and special offers
          </p>

        </div>

        <div className="w-full max-w-[700px] flex mt-[30px]">

          <input
            className="bg-[rgba(255,249,241,1)] pl-[20px] w-[70%] md:w-[80%] placeholder:text-[16px] md:placeholder:text-[20px]"
            type="email"
            placeholder="Enter your mail"
          />

          <button className="text-[14px] md:text-[16px] font-bold px-[20px] py-[10px] bg-[rgba(249,192,106,1)] w-[30%] md:w-[20%]">
            Subscribe
          </button>

        </div>

      </div>

      {/* Footer Links */}

      <div
        className="w-full bg-cover bg-bottom bg-[rgb(47,26,2)] bg-blend-overlay flex flex-col lg:flex-row gap-[40px] pt-[120px] px-[20px] md:px-[60px] lg:px-[80px] pb-[80px] relative"
        style={{ backgroundImage: "url('/fotter_image.png')" }}
      >

        {/* Logo + text */}

        <div className="flex flex-col lg:w-[27%]">

          <img className="w-[160px]" src="/Bean Scene (1).png" alt="" />

          <p className="text-white text-[14px] leading-[22px] mt-[30px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          <div className="flex gap-[20px] mt-[30px]">

            <img className="w-[20px]" src="/Vector (8).png" alt="" />
            <img className="w-[20px]" src="/Vector (9).png" alt="" />
            <img className="w-[20px]" src="/Vector (10).png" alt="" />
            <img className="w-[20px]" src="/Vector (11).png" alt="" />

          </div>

        </div>

        {/* Links */}

        <div className="flex flex-col sm:flex-row gap-[40px] lg:w-[65%] justify-between ">
<img
        className="absolute left-0 top-[-80px] w-[100px] md:w-[160px]"
        src="/pngwing 1.png"
        alt=""
      />

      <img
        className="absolute right-0 top-[-80px] w-[100px] md:w-[160px]"
        src="/pngwing 2.png"
        alt=""
      />
          <ul>
            <h1 className="text-white text-[22px] md:text-[26px] font-bold">About</h1>

            <li className="mt-[30px] text-white"><a href="">Menu</a></li>
            <li className="mt-[10px] text-white"><a href="">Features</a></li>
            <li className="mt-[10px] text-white"><a href="">News & Blogs</a></li>
            <li className="mt-[10px] text-white"><a href="">Help & Supports</a></li>
          </ul>

          <ul>
            <h1 className="text-white text-[22px] md:text-[26px] font-bold">Company</h1>

            <li className="mt-[30px] text-white"><a href="">How we work</a></li>
            <li className="mt-[10px] text-white"><a href="">Terms of service</a></li>
            <li className="mt-[10px] text-white"><a href="">Pricing</a></li>
            <li className="mt-[10px] text-white"><a href="">FAQ</a></li>
          </ul>

          <ul>
            <h1 className="text-white text-[22px] md:text-[26px] font-bold">Contact Us</h1>

            <li className="mt-[20px] text-white text-[14px]">
              Akshya Nagar 1st Block 1st Cross,
              <br /> Bangalore-560016
            </li>

            <li className="mt-[10px] text-white">+1 202-918-2132</li>
            <li className="mt-[10px] text-white">beanscene@mail.com</li>
            <li className="mt-[10px] text-white">www.beanscene.com</li>
          </ul>

        </div>

      </div>

      {/* Decorations */}

      

    </div>
  );
};

export default Footer;