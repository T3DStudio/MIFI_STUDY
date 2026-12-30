import { useState } from "react";
import ProductCard  from "../components/ProductCard";
import SearchForm   from "../components/SearchForm";
import RequestState from "../components/RequestState";
import type { ProductInfo } from "../types";

export default function ProductList() 
{
    const [searchTitle, setSearchTitle] = useState("");

    return (
        <section className="page-panel" aria-labelledby="products-heading">
            <div className="page-heading">
                <h2 id="products-heading">Товары</h2>
            </div>
            <SearchForm
                defaultValue={searchTitle}
                onSearch={(query) => setSearchTitle(query)}
                onClear ={()      => setSearchTitle(""   )}
            />
            <RequestState
                url="https://dummyjson.com/products?limit=30"
                dataKey="products"
                children={(rawData, status, error) => {
                    const products = rawData as ProductInfo[];
                    const visible  = products?.filter((p) => p.title.toLowerCase().includes(searchTitle.toLowerCase().trim())) ?? [];

                    return (
                        <div>
                            {status === "loading" && <p role="status">Загрузка товаров…</p>}
                            {status === "error" && <p role="alert">Не удалось загрузить товары: {error}</p>}
                            {status === "ready" && searchTitle.length > 0 && searchTitle.length < 2 && (
                                <p className="text-slate-500 italic">Введите минимум 2 символа</p>
                            )}
                            {status === "ready" && searchTitle.length >= 2 && visible.length === 0 && (
                                <p className="text-slate-500 italic">Ничего не найдено</p>
                            )}
                            {status === "ready" &&
                                (searchTitle.length === 0 || searchTitle.length >= 2) &&
                                visible.length > 0 && (
                                    <div className="product-list">
                                        {visible.map((product) => (
                                            <ProductCard
                                                key     ={product.id}
                                                id      ={product.id}
                                                title   ={product.title}
                                                category={product.category}
                                                price   ={product.price}
                                            />
                                        ))}
                                    </div>
                                )}
                        </div>
                    );
                }}
            />
        </section>
    );
}
