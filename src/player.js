// some stupid logic here I guess
// import { getTrack } from "./database";
import { saveVolume, getVolume, loadVolume } from "./localStorage";
import { getTrack } from "./database";
let currentTrack = null;
let currentAudioURL = null;
let currentAudioProgress = null;

// This is for the queue system (so Autoplay and skip/previous works)
let currentQueue = [];
let currentIndex = -1;

export const audioPlayer = new Audio();

export function selectTrack(track) {
  currentIndex = currentQueue.findIndex((item) => item.id === track.id); // lets selectTrack know what current track index is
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

export function getAudioElement() {
  return {
    currentTime: audioPlayer.currentTime,
    duration: audioPlayer.duration || 0,
  };
}

export function getAudioDuration() {
  return new Promise((resolve, reject) => {
    if (audioPlayer.readyState >= 1) {
      resolve(audioPlayer.duration);
      return;
    }

    audioPlayer.addEventListener(
      "loadedmetadata",
      () => {
        // console.log(audioPlayer.duration);
        resolve(audioPlayer.duration);
      },
      { once: true },
    );

    audioPlayer.addEventListener(
      "error",
      () => {
        reject(new Error("Unable to read audio metadata"));
      },
      { once: true },
    );
  });
}

export function elapsed() {
  return audioPlayer.currentTime;
}

export function jumpElapse(time) {
  audioPlayer.currentTime = time;
}

export function recalcVol(rawVolume) {
  return rawVolume / 100;
}

export function setVolume(level) {
  level = recalcVol(level);
  audioPlayer.volume = level;
  saveVolume(level);
}

// cloned from setVolume to accomodate with functions that needed change instead of specific level
export function modifyVolume(delta) {
  const newDelta = audioPlayer.volume + recalcVol(delta);
  let finalVolume = Math.max(0, Math.min(1, newDelta));
  audioPlayer.volume = finalVolume;

  saveVolume(finalVolume);
  return audioPlayer.volume;
}

export function setQueue(tracks) {
  currentQueue = tracks;
}

export async function skipTrack(state) {
  if (currentQueue.length == 0) return;

  currentIndex += state;

  // loops the entire index if the queue is done
  currentIndex = (currentIndex + currentQueue.length) % currentQueue.length;

  const next = currentQueue[currentIndex];

  selectTrack(next);
  await audioPlayer.play();

  return next;
}

export function getCurrentIndex() {
  return currentIndex;
}
