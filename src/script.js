import { importMusic } from "./importer.js";
import { getTrack, getAllTracks, deleteTrack } from "./database.js";
import {
  audioPlayer,
  selectTrack,
  togglePlayback,
  getPlaybackState,
  getAudioDuration,
  elapsed,
  jumpElapse,
  setVolume,
  setQueue,
  skipTrack,
  modifyVolume,
  getCurrentIndex,
} from "./player.js";
import {
  saveCurrentTrack,
  getVolume,
  saveVolume,
  loadVolume,
  loadCurrentTrack,
  getTrackInformation,
} from "./localStorage.js";

const musicImporter = document.querySelector("#music-importer");
const phone_musicImporter = document.querySelector("#music-importer-phone");
const explorerPrompt = document.querySelector("#explorer");
const tracks = document.querySelector("#tracks");

const mode = document.querySelector("#configure");
const options = document.querySelector("#configure-options");

const cassette_toggle = document.querySelector("#cassette");
const vinyl_toggle = document.querySelector("#vinyl");
const cd_toggle = document.querySelector("#cd");

const playBtn = document.querySelector("#play-toggle");
const svgPlay = document.querySelector("#play-icon");
const svgPause = document.querySelector("#pause-icon");
const cassette = document.querySelector(".cassette-stage");
const cdClass = document.querySelector(".cd-player");
const vinyl = document.querySelector(".vinyl-stage");

const duration = document.querySelector("#duration");
const curDuration = document.querySelector("#current-duration");

const progress = document.querySelector("#progress-bar");
const volumeAdjust = document.querySelector("#volume-bar");

const nextBtn = document.querySelector("#skip-next");
const previousBtn = document.querySelector("#skip-previous");

const currentSong = document.querySelector("#current-song");
const currentTime = document.querySelector("#current-time");

const phone_MenuBTN = document.querySelector(".mobile-menubtn");
const phone_navbar = document.querySelector(".navbar-phone");

const phone_mobileopen = document.querySelector(".mobilebtn-open");
const phone_mobileclose = document.querySelector(".mobilebtn-close");

const DNDArea = document.querySelector(".dragndrop-area");

let menuState = false;

// Initialisers

loadVolume();
loadCurrentTrack();
UpdateTrackName();
updateTrackDuration(getTrack(String(getTrackInformation())));

// restores the index of a song
initialiseUI();
//

setInterval(() => {
  updateCurrentTime();
}, 100);

volumeAdjust.value = getVolume() * 100;

// Mode handler
cassette_toggle.addEventListener("click", () => {
  cassette.hidden = false;
  vinyl.hidden = true;
  cdClass.hidden = true;
});

vinyl_toggle.addEventListener("click", () => {
  cassette.hidden = true;
  vinyl.hidden = false;
  cdClass.hidden = true;
});

cd_toggle.addEventListener("click", () => {
  cdClass.hidden = false;
  cassette.hidden = true;
  vinyl.hidden = true;
});

playBtn.addEventListener("click", async () => {
  await togglePlayback();

  const { isPlaying } = getPlaybackState();

  updatePlaybackUI(isPlaying);
});

function initialiseUI() {
  svgPlay.classList.remove("hidden");
  svgPause.classList.add("hidden");
}

function updatePlaybackUI(state) {
  cassette.classList.toggle("is-running", state);
  vinyl.classList.toggle("is-running", state);
  cdClass.classList.toggle("is-running", state);

  svgPlay.classList.toggle("hidden", state);
  svgPause.classList.toggle("hidden", !state);
  playBtn.setAttribute("aria-pressed", String(state));
}

function stopAllUI() {
  cassette.classList.toggle("is-running", false);
  vinyl.classList.toggle("is-running", false);
  cdClass.classList.toggle("is-running", false);

  // playBtn.textContent = "Play";
  // initialiseUI();
  playBtn.setAttribute("aria-pressed", String(false));
}
// Music handler stuffs

musicImporter.addEventListener("click", (e) => {
  e.preventDefault();
  explorerPrompt.click();
});

phone_musicImporter.addEventListener("click", (e) => {
  e.preventDefault();
  explorerPrompt.click();
});

explorerPrompt.addEventListener("change", async (e) => {
  await importMusic(e.target.files);
  await refreshLibs();

  e.target.value = "";
});

DNDArea.addEventListener("dragover", async (e) => {
  e.preventDefault();
});

DNDArea.addEventListener("drop", async (e) => {
  e.preventDefault();
  await importMusic(e.dataTransfer.files);
  await refreshLibs();

  e.target.value = "";
});

mode.addEventListener("click", () => {
  const isOpen = !options.hidden;
  options.hidden = isOpen;
  mode.classList.toggle("open");
  mode.setAttribute("aria-expanded", String(!isOpen));
});

function renderTracks(libTracks) {
  tracks.innerHTML = "";

  for (const track of libTracks) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "musics";
    // btn.style = "";
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "musics-delete";
    li.className = "music-li";

    let tracktitle = track.title;
    tracktitle = tracktitle.substring(0, tracktitle.length - 4);

    btn.textContent = `${track.artist} - ${tracktitle}`;
    deleteBtn.textContent = "Delete";
    deleteBtn.style.backgroundColor = "red";
    deleteBtn.style.color = "white";

    btn.addEventListener("click", async () => {
      stopAllUI();
      selectTrack(track);
      saveCurrentTrack(track);
      await updateTrackDuration(track);
      // await updatePlaybackUI();
      initialiseUI();
      await UpdateTrackName();
    });

    deleteBtn.addEventListener("click", async () => {
      await deleteTrack(track.id);
      await refreshLibs();
    });
    li.append(btn, deleteBtn);
    tracks.appendChild(li);
  }
}

async function refreshLibs() {
  const libTracks = await getAllTracks();

  setQueue(libTracks);
  renderTracks(libTracks);

  const savedId = getTrackInformation();

  const savedTrack = libTracks.find((track) => track.id === savedId);

  if (savedTrack) {
    selectTrack(savedTrack);
  }

  console.log(`Current song index: ${getCurrentIndex()}`);
}

// Constantly updates the time
audioPlayer.addEventListener("timeupdate", () => {
  const curTime = Math.floor(elapsed());
  progress.value = curTime;
  // dur = Math.round(dur);s

  let minutes = Math.floor(curTime / 60);
  let seconds = curTime % 60;

  curDuration.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
});

progress.addEventListener("input", (e) => {
  jumpElapse(Number(e.target.value));
});

volumeAdjust.addEventListener("input", (e) => {
  setVolume(Number(e.target.value));
});

nextBtn.addEventListener("click", async () => {
  const track = await skipTrack(1); // adds 1 to index
  if (track) {
    await updateTrackDuration(track);
    await saveCurrentTrack(track);
    await UpdateTrackName();
  }
});
previousBtn.addEventListener("click", async () => {
  const track = await skipTrack(-1); // subtracts 1 from index
  if (track) {
    await updateTrackDuration(track);
    await saveCurrentTrack(track);
    await UpdateTrackName();
  }
});

// AUTOPLAY
audioPlayer.addEventListener("ended", async () => {
  try {
    const track = await skipTrack(1);
    if (track) await updateTrackDuration(track);
    console.log(track);
    await saveCurrentTrack(track);
    await UpdateTrackName();
  } catch (error) {
    console.error("Autoplay failed: ", error); // handles possible errors
  }
});

async function updateTrackDuration(track) {
  const dur = Math.floor(await getAudioDuration(track));

  progress.max = dur;
  progress.value = 0;
  let minutes = Math.floor(dur / 60);
  let seconds = dur % 60;

  curDuration.textContent = "0:00";
  duration.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
}

// listening for keyboard inputs (space for play)
addEventListener("keydown", (e) => {
  if (e.code === "Space" && e.target.tagName !== "INPUT") {
    console.log("Space invoked!");
    e.preventDefault();
    playBtn.click();
  } else if (e.key === "-" && e.target.tagName !== "INPUT") {
    const nVolume = modifyVolume(-10);
    volumeAdjust.value = nVolume * 100;
    console.log(volumeAdjust.value);
  } else if (e.key === "=" && e.target.tagName !== "INPUT") {
    const nVolume = modifyVolume(10);
    volumeAdjust.value = nVolume * 100;
  }
});

async function UpdateTrackName() {
  let curTrack = await getTrack(String(getTrackInformation()));
  let ctitle = curTrack.title;
  ctitle = ctitle.substring(0, ctitle.length - 4);
  currentSong.textContent = `Currently playing: ${String(curTrack.artist)} - ${ctitle}`;
}

async function updateCurrentTime() {
  const date = new Date();
  let hours = date.getHours();
  let minutes = String(date.getMinutes()).padStart(2, "0");
  let seconds = String(date.getSeconds()).padStart(2, "0");
  let state = hours > 12 ? "PM" : "AM";
  let hours_metric = hours > 12 ? hours - 12 : hours;
  currentTime.textContent = `${hours_metric}:${minutes}:${seconds} ${state}`;
}

phone_MenuBTN.addEventListener("click", () => {
  menuState = !menuState;
  phone_navbar.classList.toggle("hidden", !menuState);
  phone_mobileclose.classList.toggle("hidden", !menuState);
  phone_mobileopen.classList.toggle("hidden", menuState);
});

await refreshLibs();
