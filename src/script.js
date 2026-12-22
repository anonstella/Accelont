import { importMusic } from "./importer.js";
import { getAllTracks, deleteTrack } from "./database.js";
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
} from "./player.js";
import {
  saveCurrentTrack,
  getVolume,
  saveVolume,
  loadVolume,
  loadCurrentTrack,
} from "./localStorage.js";

const musicImporter = document.querySelector("#music-importer");
const explorerPrompt = document.querySelector("#explorer");
const tracks = document.querySelector("#tracks");

const mode = document.querySelector("#configure");
const options = document.querySelector("#configure-options");

const cassette_toggle = document.querySelector("#cassette");
const vinyl_toggle = document.querySelector("#vinyl");

const playBtn = document.querySelector("#play-toggle");
const cassette = document.querySelector(".cassette-stage");
const vinyl = document.querySelector(".vinyl-stage");

const duration = document.querySelector("#duration");
const curDuration = document.querySelector("#current-duration");

const progress = document.querySelector("#progress-bar");
const volumeAdjust = document.querySelector("#volume-bar");

const nextBtn = document.querySelector("#skip-next");
const previousBtn = document.querySelector("#skip-previous");

loadVolume();
loadCurrentTrack();

volumeAdjust.value = getVolume() * 100;

// Mode handler
cassette_toggle.addEventListener("click", () => {
  cassette.hidden = false;
  vinyl.hidden = true;
});

vinyl_toggle.addEventListener("click", () => {
  cassette.hidden = true;
  vinyl.hidden = false;
});

playBtn.addEventListener("click", async () => {
  await togglePlayback();

  const { isPlaying } = getPlaybackState();

  updatePlaybackUI(isPlaying);
});

function updatePlaybackUI(state) {
  cassette.classList.toggle("is-running", state);
  vinyl.classList.toggle("is-running", state);

  playBtn.textContent = state ? "Pause" : "Play";
  playBtn.setAttribute("aria-pressed", String(state));
}

function stopAllUI() {
  cassette.classList.toggle("is-running", false);
  vinyl.classList.toggle("is-running", false);

  playBtn.textContent = "Play";
  playBtn.setAttribute("aria-pressed", String(false));
}
// Music handler stuffs

musicImporter.addEventListener("click", (e) => {
  e.preventDefault();
  explorerPrompt.click();
});

explorerPrompt.addEventListener("change", async (e) => {
  await importMusic(e.target.files);
  await refreshLibs();

  e.target.value = "";
});

mode.addEventListener("click", () => {
  const isOpen = !options.hidden;
  options.hidden = isOpen;
  mode.setAttribute("aria-expanded", String(!isOpen));
});

function renderTracks(libTracks) {
  tracks.innerHTML = "";

  for (const track of libTracks) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    btn.textContent = `${track.artist} - ${track.title}`;
    deleteBtn.textContent = "Delete";
    deleteBtn.style.backgroundColor = "red";
    deleteBtn.style.color = "white";

    btn.addEventListener("click", async () => {
      stopAllUI();
      selectTrack(track);
      saveCurrentTrack(track);
      await updateTrackDuration(track);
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
  }
});
previousBtn.addEventListener("click", async () => {
  const track = await skipTrack(-1); // subtracts 1 from index
  if (track) {
    await updateTrackDuration(track);
    await saveCurrentTrack(track);
  }
});

// AUTOPLAY
audioPlayer.addEventListener("ended", async () => {
  try {
    const track = await skipTrack(1);
    if (track) await updateTrackDuration(track);
    console.log(track);
    await saveCurrentTrack(track);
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

await refreshLibs();
