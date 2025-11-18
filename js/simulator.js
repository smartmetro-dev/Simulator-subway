// Знаходимо всі кнопки з класом "dropdown-item"
const dropdownItems = document.querySelectorAll('.dropdown-item');

// Додаємо обробник події "click" для кожної кнопки
dropdownItems.forEach(item => {
  item.addEventListener('click', () => {
    resetStopwatch(); // Викликаємо функцію при кліку
  });
});

        let option = [];
        let nameScheme = document.querySelector("#nameScheme");

        //Функція для перемішування масиву опцій
        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        }

        // Функція для генерації чекбоксів з масиву опцій
        function generateCheckboxes(options) {
            const container = document.getElementById("checkbox-container");
            container.innerHTML = ""; // Очищення існуючих чекбоксів
            shuffleArray(options); // Перемішування опцій для випадкового порядку
            options.forEach(option => {
                const label = document.createElement("label"); // Створення елемента label для чекбоксу
                const checkbox = document.createElement("input"); // Створення елемента input для чекбоксу
                const span = document.createElement("span"); // Створення елемента span для тексту біля чекбоксу
                
                checkbox.type = "checkbox"; // Встановлення типу input як чекбокс
                checkbox.value = option.value; // Встановлення значення чекбоксу
                checkbox.classList.add("checkbox"); // Додавання класу для стилізації
                checkbox.name = "answer"; // Встановлення атрибуту name для групи чекбоксів
                
                span.classList.add("text"); // Додавання класу для стилізації тексту
                span.textContent = ` ${option.text}`; // Встановлення тексту для span
                
                label.appendChild(checkbox); // Додавання чекбоксу до label
                label.appendChild(span); // Додавання тексту до label
                container.appendChild(label); // Додавання label до контейнера
                container.appendChild(document.createElement("br")); // Додавання розриву рядка після кожного чекбоксу
            });
            addCheckboxEventListeners(); // Додавання обробників подій для новостворених чекбоксів
            startStopwatch()
        }

        // Функція для додавання обробників подій для кожного чекбоксу
        function addCheckboxEventListeners() {
            const checkboxes = document.querySelectorAll('input[type="checkbox"]');
            let currentOrder = 1; // Відстеження правильного порядку вибору чекбоксів

            checkboxes.forEach((checkbox) => {
                checkbox.addEventListener('change', function() {
                    // Перевірка, чи вибрано чекбокс у правильному порядку
                    if (checkbox.checked && parseInt(checkbox.value) !== currentOrder) {
                        document.getElementById("modal").style.display = "flex";
                       // alert("Будь ласка, оберіть відповіді у правильному порядку!"); // Сповіщення, якщо порядок неправильний
                        checkbox.checked = false; // Зняття вибору з чекбоксу, якщо порядок неправильний
                    } else if (checkbox.checked) {
                        currentOrder++; // Збільшення порядку, якщо вибрано правильно
                    } else {
                        currentOrder--; // Зменшення порядку, якщо знято вибір
                    }

                    // Перевірка, чи всі чекбокси вибрані у правильному порядку
                    if (Array.from(checkboxes).every(cb => cb.checked)) {
                        const image = document.getElementById('image');
                                image.classList.toggle('move-left'); // Відображення повідомлення про успіх, якщо все правильно
                                stopStopwatch();
                     }
                });
            });

            // Додавання обробника подій для зміни кольору тексту при виборі/знятті чекбоксу
            document.querySelectorAll(".checkbox").forEach((checkbox) => {
                checkbox.addEventListener("change", function() {
                    const text = checkbox.nextElementSibling; // Отримання елемента span поруч із чекбоксом
                    if (checkbox.checked) {
                        text.style.color = "blue"; // Встановлення кольору тексту на синій, якщо вибрано
                    } else {
                        text.style.color = "black"; // Встановлення кольору тексту на чорний, якщо не вибрано
                    }
                });
            });
        }

       
        document.querySelectorAll(".dropdown-item").forEach(button => {
    button.addEventListener("click", function() {
        option = [...options[this.id]]; // Отримуємо ID кнопки, яка була натиснута
       generateCheckboxes(option); // Передаємо відповідний набір опцій
       nameScheme.innerHTML = this.textContent
        image.classList.remove('move-left'); // Видаляє клас
    });
});


// модальне вікно

function closeModal() {
  document.getElementById("modal").style.display = "none";
}