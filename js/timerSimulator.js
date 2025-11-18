  // Змінні для збереження часу
  let seconds = 0;
  let minutes = 0;
  let hours = 0;
  let interval = null;
  let isRunning = false;

  // Функція для оновлення дисплея секундоміра
  function updateDisplay() {
      const display = document.getElementById("display");
      display.innerText = 
          (hours < 10 ? "0" + hours : hours) + ":" +
          (minutes < 10 ? "0" + minutes : minutes) + ":" +
          (seconds < 10 ? "0" + seconds : seconds);
  }

  // Основна функція секундоміра, яка збільшує час
  function stopwatch() {
    seconds++; // Збільшуємо кількість секунд

    // Якщо секунд стало 300 (5 хвилин), виводимо повідомлення та скидаємо секундомір
    if (seconds == 300) {
        alert("ви перевищили час 5 хвилин, вам призначено допоміжний поїзд");
        resetStopwatch();
        return;
    }

    if (seconds === 60) { // Якщо секунд стало 60, то обнуляємо їх і збільшуємо хвилини
        seconds = 0;
        minutes++;
        if (minutes === 60) { // Якщо хвилин стало 60, то обнуляємо їх і збільшуємо години
            minutes = 0;
            hours++;
        }
    }
    updateDisplay(); // Оновлюємо дисплей з новими значеннями
}

  // Функція для запуску секундоміра
  function startStopwatch() {
      if (!isRunning) {
          interval = setInterval(stopwatch, 1000); // Запускаємо оновлення кожну секунду
          isRunning = true;
      }
  }

  // Функція для зупинки секундоміра
  function stopStopwatch() {
      clearInterval(interval); // Зупиняємо оновлення
      isRunning = false;
  }

  // Функція для скидання секундоміра
  function resetStopwatch() {
      stopStopwatch(); // Спочатку зупиняємо секундомір
      seconds = 0;
      minutes = 0;
      hours = 0;
      updateDisplay(); // Оновлюємо дисплей після скидання
  }