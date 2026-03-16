const movies = [
  { title: "Arrival", category: "sci-fi", rating: 8.1, watched: true },
  { title: "Whiplash", category: "drama", rating: 8.5, watched: false },
  { title: "Dune", category: "sci-fi", rating: 8.0, watched: false },
  { title: "Inside Out", category: "animation", rating: 8.1, watched: true },
  { title: "The Matrix", category: "sci-fi", rating: 8.7, watched: false } 
];

const unwatchedMovies = movies.filter(movie => !movie.watched);
const highRatedMovies = movies.filter(movie => movie.rating > 8.0);

const unwatchedTitles = unwatchedMovies.map(movie => movie.title);
const highRatedTitles = highRatedMovies.map(movie => movie.title);


const unwatchedSciFiTitles = movies
  .filter(movie => movie.category === "sci-fi" && !movie.watched)
  .map(movie => movie.title);

console.log("Filmy jeszcze nieobejrzane:", unwatchedTitles);
console.log("Filmy z oceną > 8.0:", highRatedTitles);
console.log("Filmy sci-fi do obejrzenia:", unwatchedSciFiTitles);

// Zadanie działa poprawnie: odfiltrowano filmy nieobejrzane oraz z wysoką oceną, wyciągnięto ich tytuły i wyświetlono raport w konsoli. 
//  Rozszerzenie własne: dodano nowy film oraz funkcję pomocniczą do wyświetlenia nieobejrzanych filmów sci-fi. 
// Największa trudność: poprawne łączenie warunków w filter() i zapewnienie, że map() zwraca tylko tytuły, nie modyfikując oryginalnej tablicy.