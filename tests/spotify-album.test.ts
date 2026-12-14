import { describe, expect, it } from "vitest";
import { toRoomAlbum } from "../lib/spotify-album";

describe("Spotify album artwork", () => {
  it("keeps the largest available cover regardless of Spotify image order", () => {
    const album = toRoomAlbum({
      id: "abcdefghijklmnopqrstuv",
      name: "Example",
      uri: "spotify:album:abcdefghijklmnopqrstuv",
      artists: [{ name: "Artist" }],
      images: [
        { url: "https://example.com/300.jpg", width: 300 },
        { url: "https://example.com/640.jpg", width: 640 },
        { url: "https://example.com/64.jpg", width: 64 },
      ],
    });

    expect(album.image).toBe("https://example.com/640.jpg");
  });
});
