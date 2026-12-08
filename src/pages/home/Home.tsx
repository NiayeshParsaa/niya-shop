import { Link } from "react-router-dom";

function Home() {
    return (
        <div
            dir="rtl"
            className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 px-4 text-center"
        >
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
                به فروشگاه نیا خوش آمدید
            </h1>

            <p className="text-gray-500 text-base md:text-lg mb-8">
                تجربه خریدی آسان، سریع و لذت‌بخش
            </p>

            <Link
                to="/store"
                className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
                مشاهده محصولات
            </Link>
        </div>
    );
}

export default Home;