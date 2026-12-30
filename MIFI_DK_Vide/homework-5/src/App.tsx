import { Link, Route, Routes } from 'react-router-dom'
import ProductList        from './components/ProductList'
import ProductDetailsPage from './components/ProductDetailsPage'

export default function App() 
{
    return (
      <div className="app-shell">
        <header className="site-header">
          <h1>Интернет магазин</h1>
        </header>
        <main className="mx-auto max-w-4xl p-6">
          <h1 className="text-2xl font-bold">Каталог товаров</h1>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="*" element={
              <section className="page-panel">
                <h2>Маршрут не найден.</h2>
                <Link to="/">Вернуться к товарам</Link>
              </section>
            } />
          </Routes>
        </main>
      </div>
    );
}