const tripCosts = [
  { label: "nocleg", amount: 420, paidBy: "Anna" },
  { label: "paliwo", amount: 260, paidBy: "Piotr" },
  { label: "jedzenie", amount: 180, paidBy: "Anna" },
  { label: "bilety", amount: 140, paidBy: "Ola" },
  { label: "parking", amount: 50, paidBy: "Piotr" }
];

const totalCost = tripCosts.reduce((acc, cost) => acc + cost.amount, 0);

const perPerson = tripCosts.reduce((acc, cost) => {
    acc[cost.paidBy] = (acc[cost.paidBy] || 0) + cost.amount;
    return acc;
}, {});

const maxPayer = Object.entries(perPerson).reduce((max, [person, amount]) => 
    amount > max.amount ? { person, amount } : max
, { person: null, amount: 0 });

const equalShare = totalCost / Object.keys(perPerson).length;

const balances = {};
for (const [person, amount] of Object.entries(perPerson)) {
    balances[person] = +(amount - equalShare).toFixed(2);
}

console.log("Całkowity koszt wyjazdu:", totalCost);
console.log("Wydatki per osoba:", perPerson);
console.log("Osoba, która zapłaciła najwięcej:", maxPayer.person, maxPayer.amount);
console.log("Bilans względem równego podziału (dodatnie = nadpłata, ujemne = do dopłaty):", balances);

// Zadanie działa poprawnie: obliczono całkowity koszt, wydatki per osoba, wskazano największego płatnika oraz bilans przy równym podziale. 
// Rozszerzenie własne: dodano dodatkowy koszt parkingu oraz wyliczenie nadpłaty/dopłaty każdej osoby. 
// Największa trudność: prawidłowa agregacja wydatków per osoba i wyznaczenie bilansu względem równych udziałów. 