const activities = [
  { type: "bieg", minutes: 35, calories: 320 },
  { type: "rower", minutes: 50, calories: 410 },
  { type: "spacer", minutes: 20, calories: 90 },
  { type: "siłownia", minutes: 60, calories: 450 },
  { type: "pływanie", minutes: 40, calories: 380 }
];

const totalMinutes = activities.reduce((acc, act) => acc + act.minutes, 0);
const totalCalories = activities.reduce((acc, act) => acc + act.calories, 0);
const longActivities = activities.filter(act => act.minutes > 30);
const mostCaloric = activities.reduce((max, act) => act.calories > max.calories ? act : max, activities[0]);

const report = `Łączny czas aktywności: ${totalMinutes} minut
Łączne spalone kalorie: ${totalCalories}
Aktywności dłuższe niż 30 minut: ${longActivities.map(a => a.type).join(", ")}
Najbardziej kaloryczna aktywność: ${mostCaloric.type} (${mostCaloric.calories} kcal)`;

console.log(report);

// Zadanie działa poprawnie: policzono czas i kalorie, odfiltrowano długie aktywności i zbudowano raport z template literals. 
// Rozszerzenie własne: dodano pływanie jako nową aktywność i wskazano najbardziej kaloryczny trening. 
// Największa trudność: poprawne użycie reduce() do znalezienia najbardziej kalorycznej aktywności oraz czytelne połączenie wszystkich danych w jednym raporcie.