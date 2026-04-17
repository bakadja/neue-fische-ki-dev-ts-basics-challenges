import type { Playlist } from "./types.js";
import { formatFilm, getUnwatched } from "./types.js";

const playlist: Playlist = {
    name: "My Playlist",
    films: [
        { id: "1", title: "Film 1", year: 2022, watched: false },
        { id: "2", title: "Film 2", year: 2023, watched: true, rating: 5 },
        { id: "3", title: "Film 3", year: 2024, watched: false },
    ],
};

console.log(`Playlist: ${playlist.name}`);
console.log(formatFilm(playlist.films[1]));
console.log(getUnwatched(playlist));
