let todos = [
  { id: 1, title: "Oddać projekt", done: false },
  { id: 2, title: "Przeczytać rozdział", done: true },
  { id: 3, title: "Przygotować prezentację", done: false }
];

function addTodo(list, title) {
    const newTodo = { id: list.length + 1, title, done: false, priority: "normal" };
    return [...list, newTodo];
}

function markDone(list, id) {
    return list.map(todo => todo.id === id ? { ...todo, done: true } : todo);
}

function getPending(list) {
    return list.filter(todo => !todo.done);
}

const todosWithNew = addTodo(todos, "Wysłać raport");
console.log("Po dodaniu nowego zadania:", todosWithNew);

const todosMarkedDone = markDone(todosWithNew, 1);
console.log("Po oznaczeniu zadania 1 jako wykonane:", todosMarkedDone);

const pendingTodos = getPending(todosMarkedDone);
console.log("Lista zadań niewykonanych:", pendingTodos);

// Zadanie działa poprawnie: dodano nowe zadanie, oznaczono zadanie jako wykonane i wyświetlono tylko niewykonane pozycje. 
// Rozszerzenie własne: dodano pole priority dla nowych zadań. 
// Największa trudność: zachowanie niemutowalności przy dodawaniu i aktualizacji zadań z użyciem map() i spread syntax.