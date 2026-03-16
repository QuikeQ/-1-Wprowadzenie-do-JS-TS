const shoppingList = [
  { name: "chleb", quantity: 2, urgent: true },
  { name: "mleko", quantity: 1, urgent: false },
  { name: "jajka", quantity: 10, urgent: true },
  { name: "makaron", quantity: 3, urgent: false }
];

const shopList=shoppingList;

shopList.forEach(element => {
    console.log(element.name)
});

const urgentItems=shopList.filter(element=>element.urgent===true);

console.log(urgentItems)

const bigLetters=shopList.map(name=>(name.name).toUpperCase());
console.log(`Liczba pozycji pilnych: ${urgentItems.length} oraz pelna lista nazw: ${bigLetters}`);


// Zadanie działa poprawnie: tablica zakupów została utworzona, wypisano wszystkie nazwy produktów, przefiltrowano produkty pilne, a nazwy wszystkich produktów zamieniono na wielkie litery.
// Rozszerzenie własne: użyto mapowania nazw na wielkie litery, co nie było wprost wymagane w treści zadania.
// Największa trudność: początkowo pojawiał się problem z wyświetlaniem tablicy obiektów w template literal (zwracało [object Object]), trzeba było użyć .length lub JSON.stringify, żeby zobaczyć zawartość.
