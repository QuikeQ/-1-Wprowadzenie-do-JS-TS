const grades = [3.0, 4.0, 5.0, 3.5, 4.5];
const passingThreshold = 3.5;

function summarizeGrades(gradesArray) {
    const sum = gradesArray.reduce((acc, grade) => acc + grade, 0);
    const average = sum / gradesArray.length;
    
    const status = average >= passingThreshold ? "zaliczone" : "niezaliczone";

    const classification = average >= 4.5 ? "bardzo dobry"
                        : average >= 4.0 ? "dobry"
                        : average >= 3.5 ? "dostateczny"
                        : "niedostateczny";

    return { average, status, classification };
}

const result = summarizeGrades(grades);
console.log(result);

// Zadanie działa poprawnie: funkcja liczy średnią, określa status zaliczenia i zwraca obiekt z wynikami.
// Rozszerzenie własne: dodano klasyfikację ocen na podstawie średniej (bardzo dobry / dobry / dostateczny / niedostateczny). 
// Największa trudność: prawidłowe użycie reduce() i operatora trójargumentowego do klasyfikacji oceny.