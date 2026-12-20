import { importMusic } from "./importer.js";
import { getAllTracks, openDatabase } from "./database.js";
import { selectTrack, togglePlayback, getPlaybackState } from "./player.js";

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
  cassette.classList.toggle("is-running");
  vinyl.classList.toggle("is-running");

  await togglePlayback();

  const { isPlaying } = getPlaybackState();

  playBtn.textContent = isPlaying ? "Pause" : "Play";
  playBtn.setAttribute("aria-pressed", String(isPlaying));
});

// Music handler stuffs

musicImporter.addEventListener("click", (e) => {
  e.preventDefault();
  explorerPrompt.click();
});

explorerPrompt.addEventListener("change", async (e) => {
  await importMusic(e.target.files);

  const tracks = await getAllTracks();
  console.log("List of imported tracks: ", tracks);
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

    btn.textContent = `${track.artist} - ${track.title}`;

    btn.addEventListener("click", () => {
      selectTrack(track);
      console.log("Selected tracK: ", track.title);
    });

    li.appendChild(btn);
    tracks.appendChild(li);
  }
}

async function loadLibs() {
  console.log("Loading library...");
  const libTracks = await getAllTracks();

  renderTracks(libTracks);
}

loadLibs();
