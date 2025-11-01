import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef, useState } from "react";

import { hightlightsSlides } from "../constants";
import { pauseImg, playImg, replayImg } from "../utils";

gsap.registerPlugin(ScrollTrigger);

const VideoCarousel = () => {
  const videoRef = useRef([]);
  const videoSpanRef = useRef([]);
  const videoDivRef = useRef([]);

  const [video, setVideo] = useState({
    isEnd: false,
    startPlay: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: false,
  });

  const [loadedData, setLoadedData] = useState([]);

  const { isEnd, isLastVideo, startPlay, videoId, isPlaying } = video;

  // ✅ Animation for slider and video trigger
  useGSAP(
    () => {
      // Slide transition
      gsap.to("#slider", {
        xPercent: -100 * videoId,
        duration: 1.5,
        ease: "power2.inOut",
      });

      // Scroll trigger to start first video
      gsap.to("#video", {
        scrollTrigger: {
          trigger: "#video",
          start: "top center",
          toggleActions: "restart none none none",
        },
        onComplete: () => {
          setVideo((prev) => ({
            ...prev,
            startPlay: true,
            isPlaying: true,
          }));
        },
      });
    },
    { dependencies: [videoId, isEnd] }
  );

  // ✅ Progress animation (per video)
  useEffect(() => {
    let currentProgress = 0;
    const span = videoSpanRef.current;

    if (span[videoId]) {
      const anim = gsap.to(span[videoId], {
        onUpdate: () => {
          const progress = Math.ceil(anim.progress() * 100);
          if (progress !== currentProgress) {
            currentProgress = progress;

            gsap.to(videoDivRef.current[videoId], {
              width:
                window.innerWidth < 760
                  ? "12vw"
                  : window.innerWidth < 1200
                  ? "8vw"
                  : "4vw",
            });

            gsap.to(span[videoId], {
              width: `${currentProgress}%`,
              backgroundColor: "white",
            });
          }
        },
        onComplete: () => {
          if (isPlaying) {
            gsap.to(videoDivRef.current[videoId], { width: "12px" });
            gsap.to(span[videoId], { backgroundColor: "#afafaf" });
          }
        },
      });

      // Update progress based on video time
      const animUpdate = () => {
        anim.progress(
          videoRef.current[videoId].currentTime /
            hightlightsSlides[videoId].videoDuration
        );
      };

      if (isPlaying) {
        gsap.ticker.add(animUpdate);
      } else {
        gsap.ticker.remove(animUpdate);
      }

      return () => gsap.ticker.remove(animUpdate);
    }
  }, [videoId, startPlay, isPlaying]);

  // ✅ Video play/pause control
  useEffect(() => {
    if (loadedData.length >= hightlightsSlides.length) {
      const currentVideo = videoRef.current[videoId];
      if (currentVideo) {
        if (isPlaying) {
          currentVideo.play();
        } else {
          currentVideo.pause();
        }
      }
    }
  }, [startPlay, videoId, isPlaying, loadedData]);

  // ✅ Handle video playback logic
  const handleProcess = (type, i) => {
    switch (type) {
      case "video-end":
        setVideo((prev) => ({
          ...prev,
          isEnd: true,
          videoId: i + 1,
        }));
        break;
      case "video-last":
        setVideo((prev) => ({
          ...prev,
          isLastVideo: true,
        }));
        break;
      case "video-reset":
        setVideo((prev) => ({
          ...prev,
          videoId: 0,
          isLastVideo: false,
          isPlaying: true,
        }));
        break;
      case "toggle-play":
        setVideo((prev) => ({
          ...prev,
          isPlaying: !prev.isPlaying,
        }));
        break;
      default:
        return video;
    }
  };

  const handleLoadedMetaData = (i, e) => {
    setLoadedData((prev) => [...prev, e]);
  };

  return (
    <>
      {/* VIDEO SLIDER */}
      <div className="flex items-center overflow-hidden">
        {hightlightsSlides.map((list, i) => (
          <div key={list.id} id="slider" className="sm:pr-20 pr-10">
            <div className="video-carousel_container relative">
              <div className="w-full h-full flex justify-center items-center rounded-3xl overflow-hidden bg-black">
                <video
                  id="video"
                  playsInline
                  preload="auto"
                  muted
                  className={`w-full h-auto object-cover ${
                    list.id === 2 ? "translate-x-10 sm:translate-x-20" : ""
                  }`}
                  ref={(el) => (videoRef.current[i] = el)}
                  onEnded={() =>
                    i !== hightlightsSlides.length - 1
                      ? handleProcess("video-end", i)
                      : handleProcess("video-last")
                  }
                  onPlay={() =>
                    setVideo((prev) => ({ ...prev, isPlaying: true }))
                  }
                  onLoadedMetadata={(e) => handleLoadedMetaData(i, e)}
                >
                  <source src={list.video} type="video/mp4" />
                </video>
              </div>

              {/* Overlay Text */}
              <div className="absolute top-12 left-[5%] z-10 text-white">
                {list.textLists.map((text, idx) => (
                  <p key={idx} className="md:text-2xl text-lg font-medium">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* INDICATORS + CONTROLS */}
      <div className="relative flex justify-center items-center mt-10">
        <div className="flex justify-center items-center py-4 px-6 bg-gray-300/70 backdrop-blur rounded-full">
          {videoRef.current.map((_, i) => (
            <span
              key={i}
              className="mx-2 w-3 h-3 bg-gray-200 rounded-full relative cursor-pointer"
              ref={(el) => (videoDivRef.current[i] = el)}
            >
              <span
                className="absolute h-full w-full rounded-full"
                ref={(el) => (videoSpanRef.current[i] = el)}
              />
            </span>
          ))}
        </div>

        {/* Control Button */}
        <button
          className="ml-4 control-btn"
          onClick={() =>
            isLastVideo
              ? handleProcess("video-reset")
              : handleProcess("toggle-play")
          }
        >
          <img
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt={isLastVideo ? "Replay" : !isPlaying ? "Play" : "Pause"}
            className="w-6 h-6 sm:w-8 sm:h-8"
          />
        </button>
      </div>
    </>
  );
};

export default VideoCarousel;
