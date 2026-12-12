import type { IProduct } from "../../types/server"

type TProductItem = IProduct;

function ProductItem({ title, price, description, image }: TProductItem) {
    return (
        <div className="shadow border rounded pb-2 h-full">
            <img className="w-full h-36 md:h-48 lg:h-56
            object-contain p-4 rounded-t" src={image} alt="title" />
            <div dir="rtl" className="flex justify-between gap-2 px-2 mt-2">
                <h3 className="line-clamp-2 font-bold min-w-0 text-sm md:text-base min-h-10">{title}</h3>
                <span dir="ltr" className="font-bold shrink-0 text-sm md:text-base">{price}$</span>
            </div>
            <div className="px-4 mt-1">
                <p className="line-clamp-2 text-right text-gray-500 text-sm lg:text-base min-h-10">{description}</p>
            </div>
        </div>
    );
}

export default ProductItem;