const avto_spisok = [
    { img: "image/image4.jpg", title: "Приора", price: "150000р", categoria: "авто" },
    { img: "image/image3.jpg", title: "Приора", price: "175000р", categoria: "авто" },
    { img: "image/image6.jpg", title: "Ваз 2199", price: "100000р", categoria: "авто" },
    { img: "image/image2.jpg", title: "Матиз", price: "215000р", categoria: "авто" },
    { img: "image/image1.jpg", title: "Матиз", price: "230000р", categoria: "авто" },
    { img: "image/image5.jpg", title: "Шампунь", price: "500р", categoria: "прочее" },
    { img: "image/image7.jpg", title: "Антифриз", price: "900р", categoria: "прочее" },
    { img: "image/image9.jpg", title: "Тормозные колодки", price: "2000р", categoria: "запчасти" },
    { img: "image/image8.jpg", title: "Датчик фаз", price: "250р", categoria: "запчасти" }
];

const c1 = document.getElementById("c1");
const c2 = document.getElementById("c2");
const c3 = document.getElementById("c3");
const productList = document.getElementById("productList");
const ot = document.getElementById("ot");
const doo = document.getElementById("do");
const search = document.getElementById("search");

const add_obj = document.getElementById("add_obj");
const addProduct = document.getElementById("addProduct");
const close_btn = document.getElementById("close_btn");
const add = document.getElementById("add");
const err = document.getElementById("err");

const add_title = document.getElementById("add_title");
const add_price = document.getElementById("add_price");
const add_img = document.getElementById("add_img");
const add_category = document.getElementById("add_category");

renderavto_spisok();

function renderavto_spisok() {
    productList.innerHTML = '';

    let total_products = [];

    if (c1.checked) {
        total_products = avto_spisok.filter((x) => x.categoria === "авто");
    } else if (c2.checked) {
        total_products = avto_spisok.filter((x) => x.categoria === "запчасти");
    } else if (c3.checked) {
        total_products = avto_spisok.filter((x) => x.categoria === "прочее");
    } else {
        total_products = avto_spisok.slice();
    }

    if (ot.value !== "" || doo.value !== "") {
        const min = ot.value !== "" ? Number(ot.value) : 0;
        const max = doo.value !== "" ? Number(doo.value) : Infinity;

        total_products = total_products.filter((x) => {
            const priceNum = parseInt(x.price);
            return priceNum >= min && priceNum <= max;
        });
    }

    if (search.value.trim() !== '') {
        const srch = search.value.trim().toLowerCase();
        total_products = total_products.filter((x) =>
            x.title.toLowerCase().includes(srch)
        );
    }

    if (total_products.length === 0) {
        const empty = document.createElement('p');
        empty.textContent = "Ничего не найдено";
        empty.style.gridColumn = "1 / -1";
        empty.style.textAlign = "center";
        productList.append(empty);
        return;
    }

    total_products.forEach((x) => {
        const div = document.createElement('div');
        const image = document.createElement('img');
        image.src = x.img;
        image.alt = x.title;

        const p1 = document.createElement('p');
        p1.textContent = x.title;

        const p2 = document.createElement('p');
        p2.textContent = `${parseInt(x.price)} руб.`;

        div.append(image, p1, p2);
        productList.append(div);
    });
}

c1.addEventListener('change', () => {
    if (c1.checked) {
        c2.checked = false;
        c3.checked = false;
    }
    renderavto_spisok();
});

c2.addEventListener('change', () => {
    if (c2.checked) {
        c1.checked = false;
        c3.checked = false;
    }
    renderavto_spisok();
});

c3.addEventListener('change', () => {
    if (c3.checked) {
        c1.checked = false;
        c2.checked = false;
    }
    renderavto_spisok();
});

ot.addEventListener('input', () => {
    if (ot.value < 0) ot.value = 0;
    renderavto_spisok();
});

doo.addEventListener('input', () => {
    if (doo.value < 0) doo.value = 0;
    renderavto_spisok();
});

search.addEventListener('input', () => {
    renderavto_spisok();
});

add_obj.addEventListener('click', () => {
    err.textContent = "";
    addProduct.showModal();
});

close_btn.addEventListener('click', () => {
    addProduct.close();
});

add.addEventListener('click', () => {
    if (
        add_title.value.trim() === "" ||
        add_price.value.trim() === "" ||
        add_img.value.trim() === "" ||
        add_category.value.trim() === ""
    ) {
        err.textContent = "Введите всю информацию";
        return;
    }

    const new_obj = {
        img: add_img.value.trim(),
        title: add_title.value.trim(),
        price: add_price.value.trim() + "р",
        categoria: add_category.value
    };

    avto_spisok.unshift(new_obj);

    add_title.value = "";
    add_price.value = "";
    add_img.value = "";
    add_category.value = "";
    err.textContent = "";

    renderavto_spisok();
    addProduct.close();
});