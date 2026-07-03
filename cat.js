const gallery = document.getElementById("gallery");
const viewToggle = document.getElementById("viewToggle");

function render(data, el) {

    el.innerHTML = "";

    data.forEach((item) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="./img/${item.image}" alt="${item.title}">
            <div class="title">${item.title}</div>
            <div class="specs">${item.specs}</div>
            <div class="price">${item.price.toLocaleString("ru-RU")} ₽</div>
            <div class="quantity">В наличии: ${item.quantity} шт.</div>
        `;
        el.append(card);
    });
}

render(products, gallery);

viewToggle.addEventListener("click", (event) => {
    const view = event.target.dataset.view;
    if (!view) return;                       // клик мимо кнопки — игнорируем
    gallery.setAttribute("view", view);
});
