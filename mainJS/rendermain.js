let products= document.querySelector('.products');


export function renderProducts(data) {
    products.innerHTML='';
    data.slice(0, 3).forEach(element => {
        let div= document.createElement('div');
        div.classList.add('product');

        let img= document.createElement('img');
        img.src= element.image;

        let title= document.createElement('h3');
        title.innerHTML= element.title;

        let price= document.createElement('p');
        price.innerHTML= `$${element.price}`;

        div.append(img,title,price);
        products.appendChild(div);
    });
}