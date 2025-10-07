import { renderProducts } from "./rendermain.js";

let api='https://68918cc0447ff4f11fbcdba8.mockapi.io/Products';

export async function getProducts() {
    try {
        let res= await axios.get(api);
        renderProducts(res.data);
    } catch (error) {
        console.error(error)
    }
}

