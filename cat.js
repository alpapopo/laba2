const gallery = document.getElementById("gallery");
const viewToggle = document.getElementById("viewToggle");

function render(data, el) {

    el.innerHTML = "";

    data.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="./img/iphone-17-black-1-840x840.jpg" alt="">
            <div class="title">${data[index].title}</div>
            <div class="spec">${data[index].specs}</div>
            <div class="price">${item.price}</div>
            <div class="stock">В наличии: ${item.quantity} шт.</div>
        `;
        el.append(card);
    });
}

render(products, gallery);

viewToggle.addEventListener("click", (event) => {
    const view = event.target.dataset.view;
    console.log(view);
    gallery.setAttribute("view", view);
});
