const hasLaptop = true;
const hasCharger = false;
const hasNotebook = true;
const dayType = "laboratorium";



function checkReady(laptop, charger, notebook, pen) {
    if (laptop && charger && notebook && pen) {
        console.log("Student jest w pełni gotowy na zajęcia.");
    } else {
        console.log("Student NIE jest w pełni gotowy.");
    }

    const readyShort = (laptop && notebook) ? "Gotowy" : "Niegotowy";
    console.log(`Krótki komunikat: ${readyShort}`);

    !charger && console.log("Uwaga: brak ładowarki! Sprawdź baterię laptopa.");

    if (dayType === "laboratorium") {
        console.log("Pamiętaj o odzieży ochronnej i przygotowaniu do ćwiczeń praktycznych.");
    } else if (dayType === "wykład") {
        console.log("Zabierz notatnik i przyjdź punktualnie na wykład.");
    } else {
        console.log("Sprawdź plan zajęć – może być inny typ dnia.");
    }

    if (!pen) {
        console.log("Nie masz długopisu – warto kupić lub pożyczyć na zajęcia.");
    }
}
const hasPen = true; 
checkReady(hasLaptop, hasCharger, hasNotebook, hasPen);

// Zadanie działa poprawnie: funkcja sprawdza, czy student jest gotowy na zajęcia, wypisuje krótki komunikat, ostrzeżenia i zależne od dnia instrukcje. 
// // Rozszerzenie własne: dodano zmienną hasPen i dodatkową funkcję z poradą, jeśli brakuje długopisu. 
// // Największa trudność: użycie operatora && do warunkowego wywołania console.log oraz poprawne zagnieżdżenie bloków if...else zależnie od typu dnia.