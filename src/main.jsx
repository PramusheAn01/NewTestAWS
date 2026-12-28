import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, ShoppingBag, MapPin, ChevronDown, ArrowRight, Plus, Minus, Menu, X, Heart, Leaf, Clock3, Truck, ShieldCheck } from 'lucide-react';
import './styles.css';

const categories = [
  { name: 'Fresh produce', icon: '🥑', color: '#e8f2df' }, { name: 'Meat & seafood', icon: '🥩', color: '#f8e8e3' },
  { name: 'Dairy & eggs', icon: '🥛', color: '#e9f0f7' }, { name: 'Bakery', icon: '🥐', color: '#fbf0df' },
  { name: 'Pantry', icon: '🫙', color: '#f0e9f5' }, { name: 'Beverages', icon: '🥤', color: '#e2f1ef' },
  { name: 'Frozen', icon: '🍦', color: '#e8edf7' }, { name: 'Household', icon: '🧺', color: '#f4e9e5' },
];
const products = [
  { id: 1, name: 'Green avocado', detail: 'Sri Lankan · 1 piece', price: 390, old: 450, category: 'Fresh produce', image: 'photo-1523049673857-eb18f1d7b578', badge: 'Fresh pick', tint: '#f0f4e8' },
  { id: 2, name: 'Strawberries', detail: 'Freshly picked · 250g', price: 1250, old: null, category: 'Fresh produce', image: 'photo-1464965911861-746a04b4bca6', badge: 'Seasonal', tint: '#f8ecea' },
  { id: 3, name: 'Farm fresh eggs', detail: 'Free range · 10 pack', price: 890, old: 990, category: 'Dairy & eggs', image: 'photo-1518569656558-1f25e69d93d7', badge: 'Save 10%', tint: '#f6f0e5' },
  { id: 4, name: 'Sourdough loaf', detail: 'Artisan bakery · 450g', price: 780, old: null, category: 'Bakery', image: 'photo-1585478259715-876acc5be8eb', badge: 'Baked today', tint: '#f3eee5' },
];
const money = n => `Rs. ${n.toLocaleString('en-LK')}`;

function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const shown = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.detail} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const change = (id, amount) => setCart(c => ({ ...c, [id]: Math.max(0, (c[id] || 0) + amount) }));
  return <>
    <div className="notice"><span>Free delivery on your first order over Rs. 5,000</span><span className="notice-right">Shop with ease <span>·</span> Freshness guaranteed</span></div>
    <header className="header">
      <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <a className="brand" href="#top" aria-label="Keells home"><span className="brand-leaf">✳</span><span>keells<span className="brand-dot">.</span><small>GOOD THINGS, EVERY DAY</small></span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'}><a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a><a href="#shop" onClick={() => setMenuOpen(false)}>Offers</a><a href="#about" onClick={() => setMenuOpen(false)}>Our promise</a><a href="#footer" onClick={() => setMenuOpen(false)}>Help & support</a></nav>
      <div className="header-actions"><button className="location"><MapPin size={17}/><span><small>Delivering to</small><strong>Colombo 03</strong></span><ChevronDown size={15}/></button><button className="icon-button search-top" onClick={() => document.getElementById('search').focus()} aria-label="Search"><Search/></button><button className="basket"><ShoppingBag size={19}/><span className="basket-label">Basket</span><b>{totalItems}</b></button></div>
    </header>
    <main id="top">
      <section className="hero wrap">
        <div className="hero-copy"><div className="eyebrow"><span/> A little goodness goes a long way</div><h1>Fresh finds.<br/><em>Happy days.</em></h1><p>All your everyday favourites, handpicked with care and delivered right to your door.</p><a className="primary-button" href="#shop">Start shopping <ArrowRight size={17}/></a><div className="hero-proof"><div className="mini-avatars"><span>🌱</span><span>🧺</span><span>🍋</span></div><span>Loved by <strong>50,000+</strong> happy homes</span></div></div>
        <div className="hero-art"><div className="hero-image"/><div className="hero-float float-top"><span>✦</span><div><strong>Picked fresh</strong><small>just for your table</small></div></div><div className="hero-float float-bottom"><div className="circle-icon"><Truck size={18}/></div><div><strong>At your doorstep</strong><small>when it suits you</small></div></div><div className="art-sun"/></div>
        <div className="hero-index"><span>01</span><i/>04</div>
      </section>
      <section className="promise-strip wrap" id="about"><div><span className="promise-icon"><Leaf/></span><p><strong>Freshness first</strong><small>Picked and packed with care</small></p></div><div><span className="promise-icon"><Clock3/></span><p><strong>On your time</strong><small>Choose a slot that works</small></p></div><div><span className="promise-icon"><ShieldCheck/></span><p><strong>Good value, always</strong><small>Quality you can count on</small></p></div></section>
      <section className="section wrap" id="shop"><div className="section-head"><div><span className="kicker">A GOOD PLACE TO START</span><h2>What are you <em>in the mood for?</em></h2></div><a href="#products" className="text-link">Browse everything <ArrowRight size={16}/></a></div>
        <div className="category-grid">{categories.map(c => <button key={c.name} className={`category-card ${category === c.name ? 'selected' : ''}`} onClick={() => {setCategory(category === c.name ? 'All' : c.name); document.getElementById('products').scrollIntoView({behavior:'smooth'});}}><span className="category-emoji" style={{background:c.color}}>{c.icon}</span><span>{c.name}</span><ArrowRight size={15}/></button>)}</div>
      </section>
      <section className="section product-section wrap" id="products"><div className="section-head product-head"><div><span className="kicker">THE GOOD STUFF</span><h2>{category === 'All' ? 'Today’s little' : category} <em>favourites</em></h2></div><div className="search-box"><Search size={17}/><input id="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Find something lovely…"/><kbd>⌘ K</kbd></div></div>
        <div className="filter-row"><button className={category === 'All' ? 'filter active' : 'filter'} onClick={() => setCategory('All')}>All picks</button>{['Fresh produce','Dairy & eggs','Bakery'].map(c=><button key={c} className={category === c ? 'filter active' : 'filter'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{shown.map(p=><article className="product-card" key={p.id}><div className="product-image" style={{backgroundColor:p.tint}}><img src={`https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=700&q=85`} alt={p.name}/><span className="product-badge">{p.badge}</span><button className="favorite" aria-label={`Save ${p.name}`}><Heart size={17}/></button></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.detail}</p></div><div className="price-line"><strong>{money(p.price)}</strong>{p.old && <del>{money(p.old)}</del>}</div><div className="card-bottom"><span className="stock"><i/> In stock</span>{cart[p.id] ? <div className="qty"><button onClick={()=>change(p.id,-1)} aria-label="Remove one"><Minus size={14}/></button><b>{cart[p.id]}</b><button onClick={()=>change(p.id,1)} aria-label="Add one"><Plus size={14}/></button></div> : <button className="add-button" onClick={()=>change(p.id,1)}><Plus size={16}/> Add</button>}</div></div></article>)}</div>{shown.length === 0 && <div className="empty">No picks found. Try another search or category.</div>}
      </section>
      <section className="story wrap"><div className="story-image"/><div className="story-copy"><span className="kicker">A LITTLE MORE GOODNESS</span><h2>From our shelves<br/>to <em>your table.</em></h2><p>We believe the small things make a big difference. That’s why we bring together the freshest local produce, trusted favourites and a little something new to discover.</p><a className="story-link" href="#about">Get to know us <ArrowRight size={16}/></a></div><span className="story-stamp">GOOD<br/>THINGS<br/><b>✳</b></span></section>
      <section className="newsletter wrap"><div><span className="kicker">A NOTE FROM KEELLS</span><h2>Good things in your inbox.</h2><p>Fresh offers, seasonal picks and little reasons to smile.</p></div><form onSubmit={e=>{e.preventDefault(); e.currentTarget.querySelector('button').textContent='You’re on the list ✓';}}><input type="email" required placeholder="Your email address"/><button type="submit">Count me in <ArrowRight size={16}/></button></form></section>
    </main>
    <footer id="footer"><div className="footer-main wrap"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-leaf">✳</span><span>keells<span className="brand-dot">.</span><small>GOOD THINGS, EVERY DAY</small></span></a><p>Making everyday moments<br/>a little more wonderful.</p></div><div className="footer-col"><strong>Explore</strong><a href="#shop">Shop all</a><a href="#products">Fresh produce</a><a href="#products">Offers</a></div><div className="footer-col"><strong>Here to help</strong><a href="#footer">Contact us</a><a href="#footer">Delivery information</a><a href="#footer">FAQs</a></div><div className="footer-col"><strong>Find us</strong><span>Keells Super</span><span>Colombo, Sri Lanka</span><span>Every day, 8am – 10pm</span></div></div><div className="footer-bottom wrap"><span>© 2025 Keells. A little goodness, every day.</span><span>Terms & conditions　·　Privacy</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
