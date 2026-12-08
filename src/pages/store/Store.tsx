import { useEffect, useState } from "react";
import ProductItem from "../../components/productItem/ProductItem";
import Container from "../../components/container/Container";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/api";
import type { IProduct } from "../../types/server";

function Store() {
    const [products, setProducts] = useState<IProduct[]>([])
    useEffect(() => {
        getProducts().then((result) => {
            setProducts(result);
        });
    }, []);

    return (
        <div>
            <Container>
                <h1 className="text-right mt-5 font-bold text-lg">جدید ترین محصولات</h1>

                <div dir="rtl" className="grid grid-cols-1 min-[375px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                    {
                        products.map((item) => (
                            <Link key={item.id} to={`/product/${item.id}`}>
                                <ProductItem {...item} />
                            </Link>
                        ))}
                </div>
            </Container>
        </div>
    )
}

export default Store;
