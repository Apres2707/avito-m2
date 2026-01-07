function delay(time) {
        return new Promise(resolve => setTimeout(resolve, time));
}

function calculatePriceForList() {
        let cardList = document.getElementsByClassName("favorite-snippet-column-2-dLNCe")
        for (let i = 0; i < cardList.length; i++) {
                let textPrice = cardList[i].children[1].textContent.replace(/[^\d]/g, '');
                let price = parseInt(textPrice, 10);

                let textSquare = cardList[i].children[0].textContent.match(/(\d+(\.\d+)?)\s*м²/)[1];
                let square = parseFloat(textSquare);

                let pricePerSquareMeter = price / square
                let res = new Intl.NumberFormat('ru-RU').format(Math.round(pricePerSquareMeter))

                const newPriceDiv = cardList[i].children[1].cloneNode(true); // глубокое клонирование (включая детей)

                newPriceDiv.children[0].children[0].children[0].innerHTML = res + "&nbsp;₽/м<sup>2</sup>"; // заменяем текст

                cardList[i].children[1].insertAdjacentElement('afterend', newPriceDiv)

                if (pricePerSquareMeter < 100000) {
                        cardList[i].parentElement.parentElement.parentElement.parentElement.setAttribute("style", "background-color: #ccffeb;")
                } else if (pricePerSquareMeter < 105000) {
                        cardList[i].parentElement.parentElement.parentElement.parentElement.setAttribute("style", "background-color: #d8ebfd;")
                }
        }

        return null
}

function startListObserve() {
        // Выбираем целевой элемент
        let target = document.getElementsByClassName("styles-module-theme-WNNUx").item(1)

        // Конфигурация observer (за какими изменениями наблюдать)
        const config = {
                attributes: false,
                childList: true,
                subtree: false,
        };

        // Колбэк-функция при срабатывании мутации
        const callback = function (mutationsList, observer) {
                for (let mutation of mutationsList) {
                        calculatePriceForList();
                }
        };

        // Создаём экземпляр наблюдателя с указанной функцией колбэка
        const observer = new MutationObserver(callback);

        // Начинаем наблюдение за настроенными изменениями целевого элемента
        observer.observe(target, config);
        // Позже можно остановить наблюдение
        // observer.disconnect();

}

delay(2000).then(() => calculatePriceForList()).then(() => startListObserve());
