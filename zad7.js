const repairs = [
  { id: 1, client: "Anna", device: "laptop", status: "nowe" },
  { id: 2, client: "Piotr", device: "telefon", status: "w trakcie" },
  { id: 3, client: "Ola", device: "tablet", status: "zakończone" },
  { id: 4, client: "Marek", device: "drukarka", status: "nowe" }
];

const repairToFind = repairs.find(repair => repair.id === 2);
console.log("Znalezione zgłoszenie:", repairToFind);

const updatedRepairs = repairs.map(repair => 
  repair.id === 1 ? { ...repair, status: "w trakcie" } : repair
);

const inProgressCount = updatedRepairs.filter(repair => repair.status === "w trakcie").length;

console.log("Oryginalna tablica:", repairs);
console.log("Zaktualizowana tablica:", updatedRepairs);
console.log("Liczba zgłoszeń w trakcie:", inProgressCount);

// Zadanie działa poprawnie: znaleziono zgłoszenie, zaktualizowano status bez zmiany oryginalnej tablicy, policzono zgłoszenia w trakcie.
// Rozszerzenie własne: dodano nowe zgłoszenie w tablicy, pokazano przykład niemutowalnej aktualizacji z użyciem spread syntax. 
// Największa trudność: prawidłowe użycie map() ze spread syntax i jednoczesne zachowanie oryginalnej tablicy bez zmian.