import { saveTrack } from "./database.js";
import { extractMetadata } from "./music.js";

export async function importMusic(files) {
  for (const f of files) {
    try {
      const metadata = await extractMetadata(f);

      const track = {
        id: crypto.randomUUID(), // gets the UUID of the track ID I think, might have to check stackoverflow again
        ...metadata, // spread syntax cuz I hate copy and pasting
        audio: f, // I mean, it gotta be the file dawg
        dateAdded: Date.now(),
      };

      await saveTrack(track);

      console.log("Imported: ", track.title);
    } catch (error) {
      console.log("Import failed: ", f.name, error);
    }
  }
}
