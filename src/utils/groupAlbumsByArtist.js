const normalizeArtistName = (artist) =>
  artist
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
    .replace(/\s+/gu, ' ')
    .toLocaleLowerCase('el');

const groupAlbumsByArtist = (albums) => {
  const groups = new Map();

  albums.forEach((album) => {
    const key = normalizeArtistName(album.artist);
    if (!groups.has(key)) {
      groups.set(key, {
        id: album.id,
        artist: album.artist,
        artistCover: album.artistCover,
        albums: [],
      });
    }
    groups.get(key).albums.push(album);
  });

  return [...groups.values()];
};

export default groupAlbumsByArtist;
