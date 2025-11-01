import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useState, useEffect } from "react";
import { heroVideo, smallHeroVideo } from "../utils/index";
const Hero = () => {
  const [videoSrc, setVideoSrc] = useState(
    window.innerWidth < 760 ? smallHeroVideo : heroVideo
  );

  // ✅ Handle video source for responsive screen sizes
  const handleVideoSrc = () => {
    if (window.innerWidth < 760) {
      setVideoSrc(smallHeroVideo);
    } else {
      setVideoSrc(heroVideo);
    }
  };

  useEffect(() => {
    window.addEventListener("resize", handleVideoSrc);
    return () => window.removeEventListener("resize", handleVideoSrc);
  }, []);

  // ✅ GSAP Animation
  useGSAP(() => {
    gsap.to("#hero-text", {
      opacity: 1,
      y: 0,
      delay: 2,
      ease: "power2.out",
    });
    gsap.to("#cta", {
      opacity: 1,
      y: -50,
      delay: 1.5,
    });
  }, []);

  return (
    <section className="relative w-full bg-black text-white overflow-hidden">
      {/* Container */}
      <div className="w-full flex flex-col items-center justify-center h-[85vh] ">
        {/* Animated Title */}
        <p
          id="hero-text"
          className="hero-title opacity-0 translate-y-4 text-3xl sm:text-4xl md:text-6xl font-semibold text-center mb-6 text-gray-400"
        >
          iPhone 16 Pro
        </p>

        {/* Responsive Video */}
        <div className="w-full sm:w-10/12 md:w-8/12 lg:w-7/12">
          <video
            autoPlay
            muted
            loop
            playsInline
            key={videoSrc}
            className="w-full h-auto rounded-lg shadow-lg object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
      <div
        id="cta"
        className="flex flex-col items-center opacity-0 translate-y-20"
      >
        <a href="#highlights" className="btn">
          Buy
        </a>
        <p className="front-normal text-xl">From $199/ month or $999</p>
      </div>
    </section>
  );
};

export default Hero;
