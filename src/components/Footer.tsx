"use client";
import Image from "next/image";
import React from "react";
import logo from "../app/assets/images/logo.svg";
import Link from "next/link";
import useScrollNavigation from "../hooks/useScrollNavigation"; // Import the custom hook

const Footer = () => {
  const { scrollToSection } = useScrollNavigation(["home", "features"]); // Use the hook

  return (
    <footer id="footer" className="bg-[#F8F8F8] w-full flex justify-center">
      <div className="max-w-[1536px] w-full">
        <div className="flex lg:flex-row flex-col w-full justify-between gap-[40px] lg:px-[8%] lg:py-[5%] px-[5%] py-[10%] xl:py-[4%]">
          <div className="flex lg:flex-row flex-col xl:gap-[147px] lg:gap-[60px] gap-[40px] items-start">
            <Image src={logo} alt="Logo" width={98} height={96} />
            <div className="flex flex-col">
              <p className="mb-[20px] lg:text-[16px] font-semibold text-darkGreen">
                PrisonPCO
              </p>
              <ul className="flex gap-[16px] flex-col text-[14px] text-darkGrey font-light">
                <li
                  className="cursor-pointer"
                  onClick={() => scrollToSection("home")}
                >
                  Home
                </li>
                <li
                  className="cursor-pointer"
                  onClick={() => scrollToSection("features")}
                >
                  Features
                </li>
                <li>
                  <Link href={"/terms-and-conditions"}>Terms & Conditions</Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col">
              <p className="mb-[20px] lg:text-[16px] font-semibold text-darkGreen">
                Download
              </p>
              <ul className="flex gap-[16px] flex-col text-[14px] text-darkGrey font-light">
                <li>
                  <a href="https://prisonpco.s3.ap-south-1.amazonaws.com/app-release+(1).apk">
                    Android
                  </a>
                </li>
                <li>
                  <a href="https://apps.apple.com/pk/app/prison-pco/id6680200065?platform=iphone">
                    IOS
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-[30px]">
            <div>
              <p className="text-black lg:text-[16px] font-semibold mb-[16px]">
                Subscribe to our Newsletter
              </p>
              <div className="flex xl:gap-[20px] gap-[10px]">
                <input
                  type="text"
                  placeholder="Email address"
                  className="bg-[#F8F8F8] text-darkGrey w-full text-[14px] border border-lightGrey rounded-[10px] p-[12px] xl:w-[308px]"
                />
                <button className="text-white bg-darkGreen rounded-[10px] p-[12px] text-[14px] px-[20px]">
                  Submit
                </button>
              </div>
            </div>
            <div>
              <p className="text-black lg:text-[16px] font-semibold mb-[16px]">
                Contact Us
              </p>
              <p className="text-darkGrey lg:text-[16px] text-[14px] font-light">
                ppfsupport@gcspvt.com
              </p>
            </div>
          </div>
        </div>
        <div className="text-black flex items-center justify-center w-full text-[12px] p-[20px]">
          <p className="text-center">© 2024 PrisonPCO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
