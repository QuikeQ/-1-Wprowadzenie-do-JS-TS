const cart = [
  { name: "Chleb", price: 4.5, quantity: 2 },
  { name: "Ser", price: 9.9, quantity: 1 },
  { name: "Sok", price: 6.2, quantity: 3 },
  { name: "Masło", price: 7.5, quantity: 2 }
];

const discountThreshold = 30;
const discountPercent = 10;

const itemTotals = cart.map(item => ({ ...item, total: item.price * item.quantity }));

const totalSum = itemTotals.reduce((acc, item) => acc + item.total, 0);

const descriptions = cart.map(item => `${item.quantity} × ${item.name}`);

const finalSum = totalSum > discountThreshold 
                 ? totalSum * (1 - discountPercent / 100) 
                 : totalSum;

console.log("Pozycje w koszyku:", descriptions);
console.log("Suma przed rabatem:", totalSum.toFixed(2));
console.log("Suma po rabacie:", finalSum.toFixed(2));

// Zadanie działa poprawnie: policzono wartość każdej pozycji, sumę koszyka i zastosowano warunek rabatu.
// Rozszerzenie własne: dodano nowy produkt w koszyku, użyto map() do wyliczenia wartości pozycji oraz budowy opisów.
// Największa trudność: zapewnienie czytelnego raportu i prawidłowe zastosowanie warunku rabatu.