const contacts = [
  { name: "Anna Nowak", phone: "500-100-200", city: "Katowice", favorite: true },
  { name: "Piotr Lis", phone: "501-300-700", city: "Sosnowiec", favorite: false },
  { name: "Ola Marek", phone: "502-400-900", city: "Katowice", favorite: true },
  { name: "Marek Kowalski", phone: "503-500-100", city: "Gliwice", favorite: false }
];

function filterByCity(city) {
    return contacts.filter(contact => contact.city === city);
}

function filterFavorites() {
    return contacts.filter(contact => contact.favorite);
}

function formatContacts(contactArray) {
    return contactArray.map(contact => `${contact.name} — ${contact.phone}`);
}

function searchByNameFragment(fragment) {
    return contacts.filter(contact => contact.name.toLowerCase().includes(fragment.toLowerCase()));
}

const katowiceContacts = formatContacts(filterByCity("Katowice"));
const favoriteContacts = formatContacts(filterFavorites());
const nameSearch = formatContacts(searchByNameFragment("marek"));

console.log("Kontakty z Katowic:", katowiceContacts);
console.log("Ulubione kontakty:", favoriteContacts);
console.log("Wyszukiwanie po fragmencie 'marek':", nameSearch);

// Zadanie działa poprawnie: przefiltrowano kontakty po mieście i ulubionych oraz sformatowano wyniki. 
// Rozszerzenie własne: dodano nowy kontakt oraz funkcję wyszukiwania po fragmencie nazwy kontaktu. 
// Największa trudność: połączenie kilku filtrów i map() w czytelny wynik oraz obsługa wyszukiwania fragmentu nazwy. 