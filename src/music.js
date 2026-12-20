// Created for handling music

import { parseBlob } from "music-metadata";

export async function extractMetadata(file) {
  const metadata = await parseBlob(file);

  return {
    title: metadata.common.title || file.name,
    artist: metadata.common.artist || "Unknown Artist",
    album: metadata.common.album || "Unknown Album",
    duration: metadata.common.album || 0,
    artwork: metadata.common.picture?.[0] || null, // just makes the artwork none (even though I prolly won't need this we'll see)
  };
}
