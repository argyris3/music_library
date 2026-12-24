import { Link } from 'react-router-dom';
import vinylImage from '../assets2/vinyl.png';

const Playlist = ({ playlists }) => {
  return (
    <div className="mt-5 w-full min-w-0 overflow-hidden lg:w-[60%]">
      <h1 className="mb-3 px-4 py-4 text-end text-2xl italic text-slate-200">Playlists</h1>
      {playlists.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 px-4 sm:grid-cols-2">
          {playlists.map((playlist) => (
            <Link
              key={playlist.id}
              to={`/playlists/${playlist.id}`}
              className="group min-w-0 overflow-hidden rounded-2xl bg-slate-800 text-slate-200 transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <img
                src={playlist.cover || vinylImage}
                alt=""
                className="mx-auto aspect-square w-full max-w-56 object-cover"
              />
              <div className="p-3">
                <h2 className="truncate font-semibold">{playlist.name}</h2>
                <p className="text-sm text-slate-400">
                  {playlist.tracks.length} {playlist.tracks.length === 1 ? 'song' : 'songs'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="px-4 text-slate-400">Create a playlist to see it here.</p>
      )}
    </div>
  );
};
export default Playlist;
