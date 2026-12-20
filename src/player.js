// some stupid logic here I guess
// import { getTrack } from "./database";
let currentTrack = null;
let currentAudioURL = null;

const audioPlayer = new Audio();

export function selectTrack(track) {
  currentTrack = track;

  if (currentAudioURL) {
    URL.revokeObjectURL(currentAudioURL);
  }

  audioPlayer.pause();

  currentAudioURL = URL.createObjectURL(track.audio);
  audioPlayer.src = currentAudioURL;
}

export async function togglePlayback() {
  if (!currentTrack) return; // easy catch in case the playback isn't linked to current track

  if (audioPlayer.paused) {
    await audioPlayer.play();
  } else {
    await audioPlayer.pause();
  }
}

export function getPlaybackState() {
  return {
    isPlaying: !audioPlayer.paused,
    currentTrack,
  };
}
