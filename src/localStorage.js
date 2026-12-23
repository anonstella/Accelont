import { audioPlayer, selectTrack } from "./player.js";
import { getAllTracks } from "./database.js";

export function loadVolume() {
  audioPlayer.volume =
    localStorage.getItem("volume") !== null ? getVolume() : 1;
  console.log("loadVolume initialised!");
  // console.log(audioPlayer.volume);
}

export function getVolume() {
  return Number(localStorage.getItem("volume"));
}

export function saveVolume(volume) {
  localStorage.setItem("volume", volume);
  console.log("New volume: ", volume);
}

export function saveCurrentTrack(track) {
  if (!track) return;

  localStorage.setItem("current_track", track.id);
  console.log(localStorage.getItem("current_track"));
}

export async function loadCurrentTrack() {
  const savedId = localStorage.getItem("current_track");

  if (!savedId) return;

  const tracks = await getAllTracks();
  const track = await tracks.find((item) => item.id === savedId);

  if (track) {
    selectTrack(track);
  }
}

export function getTrackInformation() {
  const savedId = localStorage.getItem("current_track");

  return savedId;
}
