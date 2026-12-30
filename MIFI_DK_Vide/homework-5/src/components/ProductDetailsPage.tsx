import { Link, useParams } from "react-router-dom";
import RequestState from '../components/RequestState'
import type { ProductInfo } from '../types'


export default function ProductDetailsPage()
{
    const { id } = useParams();

    return (
        <RequestState
            url="https://dummyjson.com/products?limit=30"
            dataKey="products"
            deps   ={id}
            children={(rawData, status, error) => {
                const products = rawData as ProductInfo[];
                const product  = products?.find((item) => item.id == id);

                if (status === "loading")
                    return (<p className="page-panel" role="status">Загрузка товара…</p>);
                if (status === "error")
                    return (<p className="page-panel" role="alert">Не удалось загрузить товар.</p>);

                return (
                    <section className="page-panel">
                        <h2>{product ? "Название: " + product.title : "Товар не найден"}</h2>
                        {product && (
                            <p>
                                Категория: {product.category}
                                <br />
                                Цена: {product.price}
                            </p>
                        )}
                        <Link className="mt-4" to="/">
                            Вернуться к товарам
                        </Link>
                    </section>
                );
            }}
        />
    );
}