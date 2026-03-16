const schedule = [
  { day: "poniedziałek", subject: "Programowanie", room: "A12", online: false },
  { day: "wtorek", subject: "Bazy danych", room: "online", online: true },
  { day: "czwartek", subject: "Grafika", room: "B03", online: false },
  { day: "piątek", subject: "UX", room: "online", online: true }
];

function subjects(weekDay) {
    const daySubjects = schedule
        .filter(el => el.day === weekDay)
        .map(el => `${el.day} — ${el.subject} — ${el.room} — ${el.online ? "online" : "stacjonarnie"}`);
    console.log(`Zajęcia w ${weekDay}:`);
    daySubjects.forEach(line => console.log(line));
}

subjects("poniedziałek");

console.log(`Liczba wszystkich zajęć w tygodniu: ${schedule.length}`);

const online = schedule
    .filter(el => el.online)
    .map(el => `${el.day} — ${el.subject} — ${el.room} — online`);
console.log("Zajęcia online:");
online.forEach(line => console.log(line));
console.log("Liczba zajęć online:", online.length);

const offline = schedule
    .filter(el => !el.online)
    .map(el => `${el.day} — ${el.subject} — ${el.room} — stacjonarnie`);
console.log("Zajęcia stacjonarne:");
offline.forEach(line => console.log(line));
console.log("Liczba zajęć stacjonarnych:", offline.length);

// Zadanie działa poprawnie: funkcja filtruje zajęcia po wybranym dniu i wypisuje czytelny raport, pokazano liczbę wszystkich zajęć oraz listy online i stacjonarnych z pełnymi informacjami. 
// Rozszerzenie własne: dodano podział na zajęcia online i stacjonarne wraz z liczbą zajęć i pełnym opisem w jednej linii. 
// Największa trudność: zachowanie czytelności raportu przy uwzględnieniu wszystkich pól obiektu oraz warunkowego oznaczenia trybu zajęć.