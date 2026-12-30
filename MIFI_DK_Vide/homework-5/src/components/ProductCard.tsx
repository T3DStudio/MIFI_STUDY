import { Link } from "react-router-dom";
import type { ProductCardProps } from '../types'

export default function ProductCard({ id, title, category, price }: ProductCardProps)
{
    return (
        <article className="product-card grid-cols-1 rounded-lg border-slate-300 p-6 sm:grid-cols-2">
            <div className="product-info">
                <h3>{title}</h3>
                <p className="product-category">Категория: {category}</p>
            </div>
            <p className="product-price">Цена: {price}</p>
            <div className="product-actions">
                <Link to={`/product/${id}`}>Открыть карточку товара</Link>
            </div>
        </article>
    );
}
