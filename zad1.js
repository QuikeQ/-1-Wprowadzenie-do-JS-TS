const user = {
  firstName: "Jan",
  lastName: "Kowalski",
  city: "Katowice",
  age: 21,
  fieldOfStudy: "informatyka"
};

console.log(user.firstName + " " + user.lastName)
console.log(`Moje miasto to ${user.city} oraz studiuję na kierunku ${user.fieldOfStudy}`)
if (user.age>18){
    console.log(`Osoba jest pelnoletnia`);
}
else if (user.age<18) {
    console.log(`Osoba nie jest pelnoletnia`);
}
else {
     console.log(`Osoba ma 18 lat`);
}
user.mainInterest="programowanie";
console.log(`Oraz jego główne zainteresowanie to ${user.mainInterest}`)

// Zadanie działa poprawnie: obiekt użytkownika został utworzony, wypisano pełne imię i nazwisko, komunikaty zależne od wieku oraz opis miasta i kierunku studiów.  
// Rozszerzenie własne: dodano pole 'mainInterest' i wykorzystano je w komunikacie, co wzbogaca profil użytkownika.  
// Największa trudność: początkowo nie wiedziałem, co oznacza pojęcie template literals.