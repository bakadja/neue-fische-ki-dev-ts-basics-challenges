export function formatFilm(film) {
    return `${film.title} (${film.year}) - ${film.watched ? "Watched" : "Not Watched"}${film.rating ? ` - Rating: ${film.rating}` : ""}`;
}
export function getUnwatched(playlist) {
    return playlist.films.filter((film) => !film.watched);
}
