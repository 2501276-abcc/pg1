document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("HabitInput");
    const btn = document.getElementById("Btn");
    const list = document.getElementById("HabitList");
    const resetBtn = document.getElementById("resetBtn");

    let habits;
    if (localStorage.getItem("habits")) {
        habits = JSON.parse(localStorage.getItem("habits"));
    } else {
        habits = [];
    }

    function render() {
        list.innerHTML = "";
        for (let i = 0; i < habits.length; i++) {
            const li = document.createElement("li");

            const nameSpan = document.createElement("span");
            nameSpan.textContent = habits[i].name;

            const countSpan = document.createElement("span");
            countSpan.textContent = habits[i].count + "回";

            li.appendChild(nameSpan);
            li.appendChild(countSpan);
            list.appendChild(li);
        }
    }

    btn.addEventListener("click", function () {
        if (input.value === "") return;

        const index = habits.findIndex(h => h.name === input.value);

        if (index !== -1) {
            habits[index].count++;
        } else {
            habits.push({ name: input.value, count: 1 });
        }

        localStorage.setItem("habits", JSON.stringify(habits));
        input.value = "";
        render();
    });

    resetBtn.addEventListener("click", function () {
        localStorage.removeItem("habits");
        habits = [];
        render();
    });
    render();
});
