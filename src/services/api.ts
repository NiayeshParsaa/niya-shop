import axios from "axios";

export async function getProducts() {
    const { data } = await axios.get("/db.json")

    return data.products;
}

export async function getProduct(id: string | number) {
    const products = await getProducts();

    return products.find((product: { id: string | number }) =>
        String(product.id) === String(id)
    );
}