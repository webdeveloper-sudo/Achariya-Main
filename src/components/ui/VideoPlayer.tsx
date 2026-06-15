import React from "react";

export interface VideoPlayerProps {
  videoSrc: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  playsInline?: boolean;
  objectFit?: "cover" | "contain" | "fill";
  className?: string;
}

const VideoPlayer = ({
  videoSrc,
  poster,
  autoPlay = true,
  loop = true,
  muted = true,
  controls = false,
  playsInline = true,
  objectFit = "cover",
  className = "",
}: VideoPlayerProps) => {
  if (!videoSrc) {
    return (
      <div className="w-full aspect-video flex items-center justify-center bg-brand-dark/10 dark:bg-brand-dark/80 text-brand-dark/40 font-medium rounded-xl border border-brand-dark/10 dark:border-brand-dark/40">
        No video source provided
      </div>
    );
  }

  // Detect if the video source is an iframe embed link
  const isEmbed =
    videoSrc.includes("/embed") ||
    videoSrc.includes("youtube.com") ||
    videoSrc.includes("youtu.be") ||
    videoSrc.includes("vimeo.com") ||
    videoSrc.includes("player.cloudinary.com");

  // Construct URL with query parameters for autoplay/muted/loop if it is an embed link
  const getEmbedUrl = (src: string) => {
    try {
      if (!src.startsWith("http://") && !src.startsWith("https://")) {
        return src;
      }
      const urlObj = new URL(src);
      if (autoPlay) {
        urlObj.searchParams.set("autoplay", "1");
      }
      if (muted) {
        urlObj.searchParams.set("muted", "1");
        urlObj.searchParams.set("mute", "1"); // YouTube uses "mute"
      }
      if (loop) {
        urlObj.searchParams.set("loop", "1");
      }
      if (!controls) {
        if (urlObj.hostname.includes("youtube") || urlObj.hostname.includes("youtu.be")) {
          urlObj.searchParams.set("controls", "0");
        } else {
          urlObj.searchParams.set("controls", "false");
        }
      }
      return urlObj.toString();
    } catch (e) {
      return src;
    }
  };

  // Default container classes (uses aspect-video to prevent 0-height collapses in flex/block parents)
  const defaultClasses = "w-full aspect-video rounded-xl shadow-lg border border-brand-dark/5 dark:border-brand-dark/50";

  if (isEmbed) {
    const embedUrl = getEmbedUrl(videoSrc);
    return (
      <div className={`relative overflow-hidden ${defaultClasses} ${className}`}>
        <iframe
          src={embedUrl}
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>
    );
  }

  const fitClasses = {
    cover: "object-cover",
    contain: "object-contain",
    fill: "object-fill",
  }[objectFit];

  return (
    <div className={`relative overflow-hidden ${defaultClasses} ${className}`}>
      <video
        src={videoSrc}
        poster={poster}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        controls={controls}
        playsInline={playsInline}
        className={`w-full h-full ${fitClasses} transition-all duration-300`}
      />
    </div>
  );
};

export default VideoPlayer;
