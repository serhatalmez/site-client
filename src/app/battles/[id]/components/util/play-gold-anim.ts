export function playGoldSpinner(id: string) {
  const video = document.getElementById(id) as HTMLVideoElement | null;
  if (!video) return;

  video.currentTime = 0;
  video.play();

  video.onended = () => {
    video.currentTime = video.duration;
    video.pause();
  };
}
