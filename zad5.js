const defaultTasks = ["śniadanie", "praca nad projektem", "relaks"];

function createDayPlan(name, tasks = defaultTasks) {
    let plan = `Plan dnia dla ${name}:\n`;
    tasks.forEach((task, index) => {
        plan += `${index + 1}. ${task}\n`;
    });
    plan += `Łącznie zadań: ${tasks.length}`;
    return plan;
}

const planMichal = createDayPlan("Michał", ["zajęcia", "zakupy", "trening"]);
const planAnia = createDayPlan("Ania");

console.log(planMichal);
console.log(planAnia);

// Zadanie działa poprawnie: funkcja przyjmuje imię i listę zadań, zwraca opis dnia z numeracją i liczbą zadań. 
// // Rozszerzenie własne: dodano numerowanie zadań i liczenie ich ilości, użyto parametru domyślnego, aby można było wywołać funkcję bez podania listy. 
// // Największa trudność: poprawne złączenie tekstu w pętlach oraz zapewnienie domyślnej listy zadań. 