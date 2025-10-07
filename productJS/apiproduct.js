import { render } from "./renderproduct.js";

let api='https://68918cc0447ff4f11fbcdba8.mockapi.io/Products';

export async function get() {
    try {
        let response = await axios.get(api);
        render(response.data);
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

export async function deleterender(id) {
    try {
     await axios.delete(`${api}/${id}`);
        get();
    } catch (error) {
        console.error(error)
    }
}

export async function searchtitle(value) {
    try {
        let res = await axios.get(`${api}?title=${value}`);
        render(res.data);
    } catch (error) {
         productgrid.innerHTML = 'Product Not Found';
        console.error(error);
    }
}

export async function addProduct(product) {
    try {
        await axios.post(api, product);
        get();
    } catch (error) {
        console.error(error);
    }
}

export async function updateAdminData(id, data) {
    try {
        await axios.put(`${adminApi}/${id}`, data);
        getAdminData();
    } catch (error) {
        console.error(error);
    }
}