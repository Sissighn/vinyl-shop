export type SpotifyCatalogAlbum = {
  id: string;
  name: string;
  uri: string;
  artists: Array<{ name: string }>;
  images: Array<{ url: string; width: number }>;
};

export function toRoomAlbum(album: SpotifyCatalogAlbum) {
  return {
    id: album.id,
    title: album.name,
    artist: album.artists.map((artist) => artist.name).join(", "),
    image: album.images.reduce<(typeof album.images)[number] | undefined>(
      (largest, image) => !largest || image.width > largest.width ? image : largest,
      undefined,
    )?.url ?? "",
    uri: album.uri,
  };
}
