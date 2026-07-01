"use client";
import Image from "next/image";
import React, { useState } from "react";
import logo from "../app/assets/images/logo.svg";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { LuMenu } from "react-icons/lu";
import Link from "next/link";
import useScrollNavigation from "@/hooks/useScrollNavigation";

const Navbar = () => {
  const sections = ["home", "features"];
  const { activeSection, scrollToSection } = useScrollNavigation(sections);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);

  const handleOpenDownload = () => setDownloadOpen(!downloadOpen);
  const handleOpenSidebar = () => setOpenSidebar(!openSidebar);
  const handleCloseSidebar = () => setOpenSidebar(false);

  return (
    <div className="drawer">
      <input
        id="my-drawer-3"
        type="checkbox"
        checked={openSidebar}
        onChange={handleOpenSidebar}
        className="drawer-toggle"
      />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <header className="w-full bg-white shadow-xl h-[64px] fixed flex items-center justify-center z-10">
          <div className="flex items-center justify-between px-[5%] h-full w-full max-w-[1536px]">
            <Image src={logo} alt="Logo" width={54} height={54} />
            <nav className="lg:flex hidden">
              <ul className="flex items-center gap-[30px] text-[14px]">
                {sections.map((id) => (
                  <li key={id}>
                    <a
                      className={`cursor-pointer ${
                        activeSection === id
                          ? "text-darkGreen font-bold"
                          : "text-black"
                      }`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(id);
                      }}
                    >
                      {id.charAt(0).toUpperCase() + id.slice(1)}
                    </a>
                  </li>
                ))}
                <li>
                  <p className="relative">
                    <span
                      className="flex items-center gap-[5px] cursor-pointer"
                      onClick={handleOpenDownload}
                    >
                      <span className="text-black">Download</span>
                      {downloadOpen ? (
                        <FaAngleUp color="#494949" />
                      ) : (
                        <FaAngleDown color="#494949" />
                      )}
                    </span>
                    {/* Dropdown menu */}
                    <span
                      className={`absolute top-full left-0 right-0 border p-[10px] bg-white flex flex-col gap-[10px] items-start transition-all duration-300 ease-in-out ${
                        downloadOpen
                          ? "max-h-40 opacity-100"
                          : "max-h-0 opacity-0 overflow-hidden"
                      }`}
                    >
                      <Link
                        href="https://prisonpco.s3.ap-south-1.amazonaws.com/app-release+(1).apk"
                        className="text-black"
                      >
                        Android
                      </Link>
                      <Link
                        href="https://apps.apple.com/pk/app/prison-pco/id6680200065?platform=iphone"
                        className="text-black"
                      >
                        IOS
                      </Link>
                    </span>
                  </p>
                </li>
              </ul>
            </nav>
            <div className="flex-none lg:hidden">
              <label
                htmlFor="my-drawer-3"
                aria-label="open sidebar"
                className="btn btn-square btn-ghost"
              >
                <LuMenu size={25} color="black" />
              </label>
            </div>
          </div>
        </header>
      </div>
      <div className="drawer-side z-20">
        <label
          htmlFor="my-drawer-3"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="bg-white min-h-full sm:w-80 w-[75%]">
          {/* Sidebar content */}
          <div className="flex w-full justify-between items-center p-[15px]">
            <Image src={logo} alt="Logo" width={54} height={54} />
            <RxCross2 size={20} color="black" onClick={handleCloseSidebar} />
          </div>
          <ul className="flex flex-col w-full">
            {sections.map((id) => (
              <li
                key={id}
                className="flex items-center text-[16px] text-black justify-start px-[20px] py-[25px] border-b"
              >
                <a
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                    setOpenSidebar(false);
                  }}
                >
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </a>
              </li>
            ))}
            <li
              className="flex flex-col text-[16px] text-black justify-start px-[20px] py-[25px]"
              onClick={handleOpenDownload}
            >
              <span className="flex items-center gap-[5px]">
                <p className="text-black">Download</p>
                {downloadOpen ? (
                  <FaAngleUp color="#494949" />
                ) : (
                  <FaAngleDown color="#494949" />
                )}
              </span>
              {downloadOpen && (
                <div className="flex flex-col gap-[10px]">
                  <Link
                    href="https://prisonpco.s3.ap-south-1.amazonaws.com/app-release+(1).apk"
                    className="text-[14px] text-black py-[5px] mt-[10px]"
                  >
                    Android
                  </Link>
                  <Link
                    href="https://apps.apple.com/pk/app/prison-pco/id6680200065?platform=iphone"
                    className="text-[14px] text-black py-[5px]"
                  >
                    IOS
                  </Link>
                </div>
              )}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
