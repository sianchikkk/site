const avto_spisok = [ 
    {img: "image/image4.jpg", title: "Приора", price: "150000р", categoria: "авто" },
    {img: "image/image3.jpg", title: "Приора", price: "175000р", categoria: "авто" },
    {img: "image/image6.jpg", title: "Ваз 2199", price: "100000р", categoria: "авто" },
    {img: "image/image2.jpg", title: "Матиз", price: "215000р", categoria: "авто" },
    {img: "image/image1.jpg", title: "Матиз", price: "230000р", categoria: "авто" },
    {img: "image/image5.jpg", title: "Шампунь", price: "500р", categoria: "прочее" },
    {img: "image/image7.jpg", title: "Антифриз", price: "900р", categoria: "прочее" },
    {img: "image/image9.jpg", title: "Тормозные колодки", price: "2000р", categoria: "запчасти" },
    {img: "image/image8.jpg", title: "Датчик фаз", price: "250р", categoria: "запчасти" }

];
const k1 = document.getElementById("k1");
const k2 = document.getElementById("k2");
const k3 = document.getElementById("k3");
const maincart = document.getElementById("maincart");
const ot = document.getElementById("ot");
const doo = document.getElementById("do");

renderavto_spisok()

function renderavto_spisok(){
    avto_spisokList.innerHTML= ''
    avto_spisok.forEach((y)=>{
        const div = document.createElement('div');
        const image = document.createElement('img')
        image.src = y.img
        const p1 = document.createElement('p')
        p1.textContent = y.title
        const p2 = document.createElement('p')
        p2.textContent = `${y.price} руб.`
        div.append(image)
        div.append(p1)
        div.append(p2)
        productList.append(div)
    })
}