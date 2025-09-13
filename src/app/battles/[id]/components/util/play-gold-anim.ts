export function playGoldSpinner(document: Document, id: string) {
  const video = document.getElementById(id) as HTMLVideoElement | null;
  if (!video) return;

  video.currentTime = 0;
  video.play();

  video.onended = () => {
    video.currentTime = video.duration;
    // scale the video to 200% and fade it out
    video.style.transition = "transform 0.5s, opacity 0.5s";
    video.style.transform = "scale(2)";
    video.style.opacity = "0";

    setTimeout(() => {
      video.style.transition = "";
      video.style.transform = "scale(0)";
      video.style.opacity = "0";
      video.pause();
    }, 500);
  };
}
