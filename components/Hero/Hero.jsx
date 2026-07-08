import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FiArrowRight } from "react-icons/fi";

const Hero = () => {
  const hero = useRef();

  useGSAP(() => {
    gsap.from(".hero", {
      opacity: 0,
      y: 80,
      duration: 1.2,
      stagger: 0.2,
      ease: "power4.out",
    });
  });

  return (
    <section className="relative h-screen flex items-center">

      <div className="max-w-7xl mx-auto w-full px-8 grid lg:grid-cols-2 gap-10 items-center">

        {/* Left Side */}

        <div>

          <p className="hero text-cyan-400 tracking-[8px] uppercase mb-6">
            Welcome To Pent26
          </p>

          <h1 className="hero text-6xl lg:text-8xl font-black leading-none">
            Build
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Digital
            </span>
            <br />
            Experiences
          </h1>

          <p className="hero mt-8 text-gray-300 text-xl leading-9 max-w-xl">
            We craft premium websites, AI-powered applications and
            scalable software that help businesses grow.
          </p>

          <div className="hero flex gap-5 mt-10">

            <button className="bg-cyan-400 text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 duration-300">

              Start Project
              <FiArrowRight />

            </button>

            <button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black duration-300">

              View Work

            </button>

          </div>

        </div>

        {/* Right Side */}

        <div className="hero flex justify-center">

          <div className="w-[450px] h-[450px] rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center border border-white/10 backdrop-blur-xl">

            <h1 className="text-8xl font-black text-white">
              P26
            </h1>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;