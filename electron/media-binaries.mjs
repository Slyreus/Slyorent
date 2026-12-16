import path from "node:path";
import { fileURLToPath } from "node:url";

export const MEDIA_VERSION = "9.1";
export const MEDIA_SHA256 = Object.freeze({
  ffmpeg: "ed8f66cb877087a96f5bbb40a2944f0e764f2ad8870d5cb647360d912e62bc07",
  ffprobe: "df0199f606faa88e9ad192732a7c3987acfb647663534c297772e17730611a08",
});
export function mediaPathsForApp(applicationDirectory = fileURLToPath(new URL("../", import.meta.url))) {
  const application = path.resolve(applicationDirectory);
  const root = path.basename(application).toLowerCase() === "app.asar" ? path.dirname(application) : application;
  const directory = path.join(root, ".runtime", "media", `ffmpeg-${MEDIA_VERSION}`);
  return { ffmpeg: path.join(directory, "ffmpeg.exe"), ffprobe: path.join(directory, "ffprobe.exe") };
}
export const { ffmpeg: ffmpegPath, ffprobe: ffprobePath } = mediaPathsForApp();
