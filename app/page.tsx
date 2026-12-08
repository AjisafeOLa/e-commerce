import Image from "next/image";

const watchImage = "/WhatsApp Image 2026-11-09 at 09.00.40 (1).jpeg";

const shopCategories = [
  { name: "Luxury watches", image: watchImage, label: "Shop watches" },
  { name: "Gold jewelry", image: "/WhatsApp Image 2026-11-19 at 18.36.58.jpeg", label: "Gold chains" },
  { name: "Gold bullion", image: "/WhatsApp Image 2026-11-09 at 09.00.45.jpeg", label: "Explore gold" },
  { name: "Buyer guides", image: "/WhatsApp Image 2026-11-09 at 09.00.41 (2).jpeg", label: "Read the guide" },
];

const products = [
  { name: "Cartier Automatic Watch", price: "₦2,450,000", meta: "Stainless steel · Automatic", image: "/WhatsApp Image 2026-11-09 at 09.00.40.jpeg", badge: "Featured" },
  { name: "Luxury Chronograph Watch", price: "₦3,850,000", meta: "Blue dial · Chronograph", image: "/WhatsApp Image 2026-11-09 at 08.59.48.jpeg", badge: "New" },
  { name: "Audemars Piguet Style Watch", price: "₦1,980,000", meta: "Stainless steel · Automatic", image: "/WhatsApp Image 2026-11-09 at 09.00.40 (2).jpeg", badge: "Popular" },
  { name: "Gold Rope Chain Set", price: "₦420,000", meta: "Gold tone · Necklace set", image: "/WhatsApp Image 2026-11-19 at 18.36.58.jpeg", badge: "Only 2 left" },
  { name: "Fine Gold Bar", price: "₦18,750,000", meta: "999.9 gold · 1 kg", image: "/WhatsApp Image 2026-11-09 at 09.00.45.jpeg", badge: "Verified" },
];

export default function Home() {
  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#" aria-label="A2G Jeweler home">
          <Image className="brand-image" src="/logo.jpeg" alt="A2G Jeweler logo" width={82} height={58} priority />
        </a>

        <form className="search-form" role="search">
          <label className="sr-only" htmlFor="category">Search category</label>
          <select id="category" name="category" defaultValue="all">
            <option value="all">All categories</option>
            <option value="watches">Watches</option>
            <option value="gold">Gold jewelry</option>
            <option value="bullion">Bullion</option>
          </select>
          <label className="sr-only" htmlFor="search">Search products</label>
          <input id="search" name="search" type="search" placeholder="Search watches, gold, chains and brands" />
          <button type="submit" aria-label="Search">⌕</button>
        </form>

        <div className="header-actions">
          <a className="icon-link" href="#account" aria-label="Account">Account</a>
          <a className="icon-link" href="#orders" aria-label="Orders">Orders</a>
          <a className="icon-link" href="#cart" aria-label="Cart with 0 items">Cart <span className="cart-count">0</span></a>
        </div>
      </header>

      <nav className="category-bar" aria-label="Product categories">
        <a href="#shop">All</a>
        <a href="#shop">Luxury Watches</a>
        <a href="#new-arrivals">Gold Jewelry</a>
        <a href="#shop">Chains &amp; Bracelets</a>
        <a href="#shop">Gold Bullion</a>
        <a href="#guides">Buying Guides</a>
        <a href="#story">Authentication</a>
        <a href="#new-arrivals">New Arrivals</a>
      </nav>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Luxury, selected with confidence</p>
            <h1 id="hero-title">Own time. <em>Make</em> it gold.</h1>
            <p>Discover luxury watches, gold jewelry and investment-grade pieces selected for style, substance and lasting value.</p>
            <a className="primary-button" href="#new-arrivals">Shop luxury</a>
          </div>
          <div className="hero-media">
            <Image src="/WhatsApp Image 2026-11-19 at 18.36.58.jpeg" alt="Gold chains draped over a gloved hand" fill priority sizes="100vw" />
          </div>
        </section>

        <section className="shop-grid" id="shop" aria-label="Featured shopping categories">
          {shopCategories.map((category) => (
            <article className="shop-card" key={category.name}>
              <h2>{category.name}</h2>
              <div className="shop-card-grid">
                {[0, 1].map((item) => (
                  <a className="shop-card-item" href="#new-arrivals" key={item}>
                    <span className="shop-card-image">
                      <Image src={category.image} alt={category.name} fill sizes="(max-width: 640px) 40vw, 180px" />
                    </span>
                    <span>{item === 0 ? category.label : "Explore more"}</span>
                  </a>
                ))}
              </div>
              <a className="shop-card-link" href="#new-arrivals">See all {category.name}</a>
            </article>
          ))}
        </section>

        <section className="product-section" id="new-arrivals" aria-labelledby="product-title">
          <div className="section">
            <div className="section-header">
              <h2 className="section-heading" id="product-title">Featured <em>pieces</em></h2>
              <a className="secondary-button" href="#">Shop all</a>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-media">
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 45vw, 220px" />
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="rating">★★★★★</p>
                    <p className="product-price">{product.price}</p>
                    <p className="product-meta">{product.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="promo-grid" id="guides" aria-label="Jewelry and watch guides">
          <a className="promo-card" href="#">
            <Image src="/WhatsApp Image 2026-11-09 at 09.00.41 (3).jpeg" alt="Things to know before buying gold" fill sizes="(max-width: 980px) 100vw, 33vw" />
            <span className="promo-copy"><span>Gold guide</span><strong>Know before you buy</strong></span>
          </a>
          <a className="promo-card" href="#">
            <Image src="/WhatsApp Image 2026-11-09 at 09.00.40 (1).jpeg" alt="Audemars Piguet watch buying guide" fill sizes="(max-width: 980px) 100vw, 33vw" />
            <span className="promo-copy"><span>Watch guide</span><strong>Choose the right model</strong></span>
          </a>
          <a className="promo-card" href="#">
            <Image src="/WhatsApp Image 2026-11-09 at 09.00.41.jpeg" alt="Audemars Piguet watch buyer guide" fill sizes="(max-width: 980px) 100vw, 33vw" />
            <span className="promo-copy"><span>Buying smarter</span><strong>Protect your investment</strong></span>
          </a>
        </section>

        <section className="story" id="story" aria-labelledby="story-title">
          <div className="story-image">
            <Image src="/WhatsApp Image 2026-11-19 at 18.36.58.jpeg" alt="Gold chain and pendant jewelry showcase" fill sizes="55vw" />
          </div>
          <div className="story-copy">
            <p className="eyebrow">A2G assurance</p>
            <h2 id="story-title">Buy beautifully. Verify confidently.</h2>
            <p>Every listing should include clear condition, material, weight, sizing, serial and authenticity details before checkout.</p>
            <a className="secondary-button" href="#">Our authentication promise</a>
          </div>
        </section>

      </main>

      <footer className="footer">
        <section className="newsletter" aria-labelledby="newsletter-title">
          <h2 id="newsletter-title">Get drops, releases and collector guides.</h2>
          <form className="newsletter-form">
            <label className="sr-only" htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" placeholder="Email address" />
            <button type="submit">Subscribe</button>
          </form>
        </section>
        <div className="footer-grid">
          <div>
            <a className="brand" href="#"><Image className="footer-logo" src="/logo.jpeg" alt="A2G Jeweler" width={82} height={58} /></a>
            <p>Luxury watches and fine jewelry, selected for Nigeria.</p>
          </div>
          <div><h3>Shop</h3><div className="footer-links"><a href="#">Luxury watches</a><a href="#">Gold jewelry</a><a href="#">Chains &amp; bracelets</a><a href="#">Gold bullion</a></div></div>
          <div><h3>Help</h3><div className="footer-links"><a href="#">Delivery</a><a href="#">Returns</a><a href="#">Authentication</a><a href="#">FAQs</a></div></div>
          <div><h3>About</h3><div className="footer-links"><a href="#">Our story</a><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 A2G Jeweler</span><span>Authenticated luxury in Nigeria</span></div>
      </footer>
    </div>
  );
}
