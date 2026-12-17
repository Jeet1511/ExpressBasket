import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import axios from '../../utils/axios';
import ProductCard from '../../components/ProductCard.jsx';
import { useSocket } from '../../context/SocketContext';
import './Home.css';

const initialCatalog = { items: [], status: 'loading' };

function catalogResult(result) {
  return result.status === 'fulfilled' && Array.isArray(result.value.data)
    ? { items: result.value.data, status: 'ready' }
    : { items: [], status: 'error' };
}

function CatalogSection({ id, title, records, onRetry, renderItems, empty }) {
  return (
    <section
      className="basket-catalog-section"
      aria-busy={records.status === 'loading'}
      aria-labelledby={id}
    >
      <div className="basket-catalog-heading">
        <h2 id={id}>{title}</h2>
        <Link to="/store">
          Open catalog <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      {records.status === 'loading' && (
        <p role="status">Loading {title.toLowerCase()}…</p>
      )}
      {records.status === 'error' && (
        <div className="basket-catalog-message">
          <p role="status">We couldn’t load {title.toLowerCase()}.</p>
          <button type="button" onClick={onRetry}>
            Try again
          </button>
        </div>
      )}
      {records.status === 'ready' &&
        (records.items.length ? renderItems(records.items) : <p>{empty}</p>)}
    </section>
  );
}

const shelves = [
  ['Strawberries', 'Strawberry', 'berries'],
  ['Bakery', 'Bread', 'bread'],
  ['Dairy', 'Milk', 'milk'],
  ['Greens', 'Broccoli', 'greens'],
];

export default function Home() {
  const navigate = useNavigate();
  const { socket } = useSocket() || {};
  const [search, setSearch] = useState('');
  const [reload, setReload] = useState(0);
  const [featured, setFeatured] = useState(initialCatalog);
  const [categories, setCategories] = useState(initialCatalog);

  useEffect(() => {
    let request;
    async function loadCatalog() {
      request?.abort();
      const current = new AbortController();
      request = current;
      const options = { signal: current.signal, timeout: 12000 };
      const [products, departments] = await Promise.allSettled([
        axios.get('/products/featured', options),
        axios.get('/categories', options),
      ]);
      if (current.signal.aborted) return;
      setFeatured(catalogResult(products));
      setCategories(catalogResult(departments));
    }
    loadCatalog();
    socket?.on('product_updated', loadCatalog);
    socket?.on('category_updated', loadCatalog);
    return () => {
      request?.abort();
      socket?.off('product_updated', loadCatalog);
      socket?.off('category_updated', loadCatalog);
    };
  }, [reload, socket]);

  function retry() {
    if (featured.status === 'error') setFeatured(initialCatalog);
    if (categories.status === 'error') setCategories(initialCatalog);
    setReload((count) => count + 1);
  }

  function submitSearch(event) {
    event.preventDefault();
    const query = search.trim();
    if (query) navigate(`/store?search=${encodeURIComponent(query)}`);
  }

  return (
    <div id="market-home" className="basket-home">
      <section className="basket-opening" aria-labelledby="basket-main-heading">
        <img
          fetchPriority="high"
          alt="Market crate with leafy greens, tomatoes, fruit and bread"
          src="/showcase/crate.webp"
        />
        <div className="basket-opening-copy">
          <h1 id="basket-main-heading">
            Fresh picks.
            <br />
            Full basket.
          </h1>
          <form className="basket-search" onSubmit={submitSearch} role="search">
            <Search size={21} aria-hidden="true" />
            <input
              aria-label="Search groceries"
              type="search"
              placeholder="Find groceries"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              required
            />
            <button type="submit">Search</button>
          </form>
          <Link to="/store" className="basket-shop-link">
            Shop all groceries <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="ingredient" aria-labelledby="quick-picks">
        <div className="basket-catalog-heading">
          <h2 id="quick-picks">Quick searches</h2>
          <Link to="/categories">
            All categories <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="shelf">
          {shelves.map(([label, query, photo]) => (
            <Link
              key={photo}
              to={'/store?search=' + encodeURIComponent(query)}
              aria-label={'Search for ' + query}
            >
              <img src={'/showcase/' + photo + '.webp'} alt="" />
              <span>
                {label}
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CatalogSection
        id="basket-departments"
        title="Departments"
        records={categories}
        onRetry={retry}
        empty="No departments are listed yet."
        renderItems={(items) => (
          <ul className="basket-departments">
            {items.map((category) => (
              <li key={category._id}>
                <Link
                  to={`/store?category=${encodeURIComponent(category._id)}`}
                >
                  {category.name}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      />

      <CatalogSection
        id="basket-featured"
        title="Featured groceries"
        records={featured}
        onRetry={retry}
        empty="There are no featured groceries right now."
        renderItems={(items) => (
          <div className="basket-products">
            {items.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      />
    </div>
  );
}
