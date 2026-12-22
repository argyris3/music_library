import { Link } from 'react-router-dom';
import useMusicLibrary from '../contexts/useMusicLibrary';
import groupAlbumsByArtist from '../utils/groupAlbumsByArtist';

const normalize = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
    .toLocaleLowerCase();

const MAX_RESULTS_PER_TYPE = 6;

const SearchResults = ({ query, onSelect }) => {
  const { albums, tracks } = useMusicLibrary();
  const normalizedQuery = normalize(query);
  const artists = groupAlbumsByArtist(albums);
  const matchingArtists = artists
    .filter((artist) => normalize(artist.artist).includes(normalizedQuery))
    .slice(0, MAX_RESULTS_PER_TYPE);
  const matchingAlbums = albums
    .filter(
      (album) =>
        normalize(album.album).includes(normalizedQuery) ||
        normalize(album.artist).includes(normalizedQuery),
    )
    .slice(0, MAX_RESULTS_PER_TYPE);
  const matchingTracks = tracks
    .map((track) => ({
      track,
      album: albums.find((album) =>
        track.albumId != null && album.id != null
          ? String(track.albumId) === String(album.id)
          : track.albumFolder === album.folder,
      ),
    }))
    .filter(({ track }) => normalize(track.title).includes(normalizedQuery))
    .slice(0, MAX_RESULTS_PER_TYPE);
  const hasResults = matchingArtists.length + matchingAlbums.length + matchingTracks.length > 0;

  return (
    <div
      id="music-search-results"
      aria-live="polite"
      className="absolute inset-x-3 top-full mt-2 max-h-[min(70vh,40rem)] overflow-y-auto rounded-2xl border border-slate-700 bg-slate-950/95 p-4 text-slate-200 shadow-2xl backdrop-blur sm:inset-x-5 sm:p-5"
    >
      {!hasResults ? (
        <p className="py-4 text-center text-slate-400">No results for “{query.trim()}”.</p>
      ) : (
        <div className="space-y-5">
          {matchingArtists.length > 0 && (
            <section aria-labelledby="search-artists-heading">
              <h2 id="search-artists-heading" className="mb-2 text-lg font-semibold">
                Artists
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {matchingArtists.map((artist) => (
                  <Link
                    key={artist.id}
                    to={`/artists/${artist.id}`}
                    onClick={onSelect}
                    className="flex min-w-0 items-center gap-3 rounded-xl bg-white/5 p-2 hover:bg-white/10"
                  >
                    {artist.artistCover && (
                      <img src={artist.artistCover} alt="" className="h-11 w-11 shrink-0 rounded-full object-cover" />
                    )}
                    <span className="truncate">{artist.artist}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {matchingAlbums.length > 0 && (
            <section aria-labelledby="search-albums-heading">
              <h2 id="search-albums-heading" className="mb-2 text-lg font-semibold">
                Albums
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {matchingAlbums.map((album) => (
                  <Link
                    key={album.id}
                    to={`/albums-details/${album.id}`}
                    onClick={onSelect}
                    className="flex min-w-0 items-center gap-3 rounded-xl bg-white/5 p-2 hover:bg-white/10"
                  >
                    {album.cover && (
                      <img src={album.cover} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                    )}
                    <span className="min-w-0">
                      <span className="block truncate">{album.album}</span>
                      <span className="block truncate text-sm text-slate-400">{album.artist}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {matchingTracks.length > 0 && (
            <section aria-labelledby="search-tracks-heading">
              <h2 id="search-tracks-heading" className="mb-2 text-lg font-semibold">
                Tracks
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {matchingTracks.map(({ track, album }) => (
                  <Link
                    key={track.path}
                    to={album ? `/albums-details/${album.id}` : '/albums'}
                    onClick={onSelect}
                    className="flex min-w-0 items-center gap-3 rounded-xl bg-white/5 p-2 hover:bg-white/10"
                  >
                    {track.cover && (
                      <img src={track.cover} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                    )}
                    <span className="min-w-0">
                      <span className="block truncate">{track.title}</span>
                      <span className="block truncate text-sm text-slate-400">
                        {album ? `${album.artist} · ${album.album}` : track.album}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
