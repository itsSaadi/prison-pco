import Image from "next/image";
import heroImage from "../app/assets/images/hero-image.svg";
import easyNavigationImage from "../app/assets/images/easy-navigation-image.svg";
import callingFeatureImage from "../app/assets/images/calling-feature-image.svg";
import advancedFeatureImage from "../app/assets/images/advanced-feature-image.svg";
import easyRegistrationImage from "../app/assets/images/easy-registration-image.svg";
import appleIcon from "../app/assets/images/apple-icon.svg";
import googleIcon from "../app/assets/images/google-play-icon.svg";
import Link from "next/link";

export default function Home() {
  return (
    <main className="pt-[64px]">
      <section
        id="home"
        className="bg-hero-gradient xl:h-[585px] h-[425px] w-full flex justify-center"
      >
        <div className="flex w-full max-w-[1536px]">
          <div className="lg:basis-[50%] flex items-center justify-center px-[4%]">
            <div className="flex flex-col gap-[21px] items-start">
              <h1 className="text-white xl:text-[40px] lg:text-[30px] text-[25px] font-medium">
                Reliable, Secure, and Simple PrisonPCO, Where Connections
                Matter.
              </h1>

              <div className="flex flex-col sm:flex-row items-center h-full gap-[10px] sm:gap-[30px]">
                <Link
                  href={
                    "https://github.com/itsSaadi/prison-pco/releases/download/v1.0.0/basee.apk"
                  }
                  className="text-white sm:text-[14px] text-[12px] font-medium border h-full border-white bg-heroButton rounded-[15px] px-[20px] py-[13px] flex items-center justify-center gap-[10px]"
                >
                  <Image
                    src={googleIcon}
                    alt="Google Play"
                    width={26}
                    height={26}
                    className="sm:w-[28.5px] sm:h-[31.2px] w-[20px] h-[20px]"
                  />
                  <span>Download PrisonPco</span>
                </Link>
                <Link
                  href={
                    "https://apps.apple.com/pk/app/prison-pco/id6680200065?platform=iphone"
                  }
                  className="text-white sm:text-[14px] text-[12px] font-medium border border-white bg-heroButton rounded-[15px] px-[20px] py-[13px] flex items-center justify-center gap-[10px]"
                >
                  <Image
                    src={appleIcon}
                    alt="Apple Store"
                    width={26}
                    height={26}
                    className="sm:w-[28.5px] sm:h-[31.2px] w-[20px] h-[20px]"
                  />
                  <span>Download PrisonPco</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:basis-[50%] hidden lg:flex">
            <Image
              src={heroImage}
              alt="Hero image"
              width={711}
              height={585}
              className="lg:h-[425px] xl:h-[585px]"
            />
          </div>
        </div>
      </section>
      <section
        id="features"
        className="flex w-full justify-center bg-[#F2F2F2]"
      >
        <div className="flex flex-col items-center justify-center w-full h-[284px] lg:px-0 px-[5%] max-w-[732px]">
          <h4 className="text-darkGreen xl:text-[25px] font-bold text-[20px] mb-[30px]">
            Features
          </h4>
          <p className="text-center text-darkGrey lg:text-[16px] text-[14px]">
            PrisonPCO provides secure, high-quality audio and video calls, along
            with easy scheduling and call management. Designed for privacy and
            simplicity, it ensures seamless communication, helping incarcerated
            individuals stay connected with their loved ones.
          </p>
        </div>
      </section>
      <section
        id="easy-navigation"
        className="bg-white flex justify-center w-full"
      >
        <div className="flex lg:flex-row flex-col-reverse max-w-[1536px]">
          <div className="lg:basis-[50%] flex flex-col justify-center lg:gap-[30px] gap-[25px] xl:px-[10%] lg:px-[4%] lg:py-0 py-[15%] px-[5%]">
            <h4 className="text-darkGreen xl:text-[25px] font-bold text-[20px]">
              Easy Navigation
            </h4>
            <p className="text-darkGrey lg:text-[16px] text-[14px]">
              App offers a user-friendly interface with easy navigation, making
              tasks like scheduling calls, managing contacts, and viewing call
              history simple and accessible for all users.
            </p>
          </div>
          <div className="lg:basis-[50%] lg:py-0 py-[25px]">
            <Image
              src={easyNavigationImage}
              alt="Easy Navigation"
              width={711}
              height={585}
            />
          </div>
        </div>
      </section>
      <section
        id="calling-feature"
        className="bg-white flex justify-center w-full"
      >
        <div className="flex lg:flex-row-reverse flex-col-reverse max-w-[1536px]">
          <div className="lg:basis-[50%] flex flex-col justify-center lg:gap-[30px] gap-[25px] xl:px-[10%] lg:px-[4%] lg:py-0 py-[15%] px-[5%]">
            <h4 className="text-darkGreen xl:text-[25px] font-bold text-[20px]">
              Calling Feature
            </h4>
            <p className="text-darkGrey lg:text-[16px] text-[14px]">
              PrisonPCO provides crystal-clear audio and video calling, ensuring
              reliable communication with loved ones through easy call setup and
              high-quality connections.
            </p>
          </div>
          <div className="lg:basis-[50%] lg:py-0 py-[25px]">
            <Image
              src={callingFeatureImage}
              alt="Calling Feature"
              width={711}
              height={585}
            />
          </div>
        </div>
      </section>
      <section
        id="advanced-feature"
        className="bg-white flex justify-center w-full"
      >
        <div className="flex lg:flex-row flex-col-reverse max-w-[1536px]">
          <div className="lg:basis-[50%] flex flex-col justify-center lg:gap-[30px] gap-[25px] xl:px-[10%] lg:px-[4%] lg:py-0 py-[15%] px-[5%]">
            <h4 className="text-darkGreen xl:text-[25px] font-bold text-[20px]">
              Advanced Feature
            </h4>
            <p className="text-darkGrey lg:text-[16px] text-[14px]">
              This App offers advanced features like call scheduling, contact
              management, and call history tracking, enabling users to
              effectively manage their communication and stay connected with
              their families.
            </p>
          </div>
          <div className="lg:basis-[50%] lg:py-0 py-[25px]">
            <Image
              src={advancedFeatureImage}
              alt="Advanced Feature"
              width={711}
              height={585}
            />
          </div>
        </div>
      </section>
      <section
        id="easy-registration"
        className="bg-white flex justify-center w-full"
      >
        <div className="flex lg:flex-row-reverse flex-col-reverse max-w-[1536px] lg:mb-[164px] mb-[100px]">
          <div className="lg:basis-[50%] flex flex-col justify-center lg:gap-[30px] gap-[25px] xl:px-[10%] lg:px-[4%] lg:py-0 py-[15%] px-[5%]">
            <h4 className="text-darkGreen xl:text-[25px] font-bold text-[20px]">
              Easy Registration
            </h4>
            <p className="text-darkGrey lg:text-[16px] text-[14px]">
              App features a simple registration process, allowing users to
              quickly create accounts and connect with loved ones effortlessly
              from the start.
            </p>
          </div>
          <div className="lg:basis-[50%] lg:py-0 py-[25px]">
            <Image
              src={easyRegistrationImage}
              alt="Easy Registration"
              width={711}
              height={585}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
