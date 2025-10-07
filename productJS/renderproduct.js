import { addProduct, deleterender, searchtitle, updateAdminData } from "./apiproduct.js";

let productgrid=document.querySelector('.productsgrid');
let searchinput = document.querySelector('.search-input');
let addModal = document.querySelector('.addModal');
let cancelBtn = document.querySelector('.cancelBtn');
let addForm = document.querySelector('.addForm');
let editModal = document.querySelector('.editModal');
let cancelBtn1 = document.querySelector('.cancelBtn1');
let addBtn = document.querySelector('.addBtn');

export function render(data) {
    productgrid.innerHTML = '';
    data.forEach(element => {
        let div= document.createElement('div');
        div.classList.add('product');

        let img= document.createElement('img');
        img.src= element.image;

        let title= document.createElement('h3');
        title.innerHTML= element.title;

        let price= document.createElement('p');
        price.innerHTML= `$${element.price}`;

        let deletebtn= document.createElement('button');
        deletebtn.innerHTML= 'Delete';
        deletebtn.classList.add('deletebtn');
        deletebtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleterender(element.id);
        });

        let editbtn= document.createElement('button');
        editbtn.innerHTML= 'Edit';
        editbtn.classList.add('editbtn');
        editbtn.onclick = () => {
            editModal.showModal();
        }
     

        
        let div1= document.createElement('div');
        div1.classList.add('btns');
        


        div1.append(deletebtn,editbtn);
        div.append(img,title,price,div1);
        div.onclick= (e) => {
            if (e.target === deletebtn || e.target === editbtn) return;
            window.open(`/pages/product.html?id=${element.id}`);
        }

        productgrid.appendChild(div);
    });
}
searchinput.oninput = () => {
    let value = searchinput.value;
    searchtitle(value);
}
    addBtn.onclick = () => {
        addModal.showModal();
    };

cancelBtn.onclick = () => {
    addModal.close();
}

addForm.onsubmit = async (e) => {
    e.preventDefault();
    let formData = new FormData(addForm);
    let product = {
        image: formData.get('img'),
        title: formData.get('title'),
        price: formData.get('price')
    };
    try {
        await addProduct(product);
        addModal.close();
        addForm.reset();
        if (typeof searchtitle === 'function') searchtitle("");
    } catch (error) {
        alert('Failed to add product.');
    }
}
cancelBtn1.onclick = () => {
    editModal.close();
}
