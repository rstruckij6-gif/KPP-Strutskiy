export const users = [];
export const movies = [];

let nextUserId = 1;
let nextMovieId = 1;

export function getNextUserId() {
  return String(nextUserId++);
}

export function getNextMovieId() {
  return String(nextMovieId++);
}
