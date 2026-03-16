const expenses = [18.5, 42, 9.99, 27, 61.3, 15, 33.5];
console.log(expenses)




const sum= expenses.reduce((tmp, expense) => tmp + expense, 0);
console.log(sum);


let avg=sum/expenses.length;
console.log(avg)


let max=0;
expenses.forEach(expense => {
    if (max<expense){
        max=expense
    }
});
console.log(max)

let min=expenses[0];
expenses.forEach(expense => {
    if (min>expense){
        min=expense
    }
});
console.log(min)

console.log(`
Wszystkie wydatki w tablicy: ${expenses}, 
Suma wszystkich wydatków: ${sum},
Średni wydatek: ${avg},
Największy wydatek: ${max},
Najmniejszy wydatek: ${min}
`)

// Zadanie działa poprawnie: tablica wydatków została utworzona, policzona suma, średnia, maksimum i minimum.
// Rozszerzenie własne: dodano wyliczenie najmniejszego wydatku (`min`) – to dodatkowa statystyka poza wymaganiami.
// Największa trudność: początkowo trzeba było rozróżnić różne metody iteracji (forEach vs reduce) i prawidłowo inicjalizować zmienne dla min/max.