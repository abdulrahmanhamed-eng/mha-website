
import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: { en: "La Vache El Haloub", ar: "لافاش الحلوب" },
    desc: { en: "Pure Cow Ghee", ar: "سمن بقري صافي" },
    price: 180,
    size: "1600 G",
    image: "/products/560048_main.avif",
  },
  {
    id: 2,
    name: { en: "N&Z Pure Cow Butter Oil", ar: "سمنة N&Z" },
    desc: { en: "Milky Farm Foods", ar: "سمن بقري" },
    price: 220,
    size: "1600 G",
    image: "/products/81JgHfPCSuL (1).jpg",
  },
];

function App() {
  const [language, setLanguage] = useState("en");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const isArabic = language === "ar";

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);

      if (found) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const t = {
    home: isArabic ? "الرئيسية" : "Home",
    about: isArabic ? "من نحن" : "About",
    products: isArabic ? "منتجاتنا" : "Products",
    contact: isArabic ? "تواصل معنا" : "Contact",
    heroTitle: isArabic
      ? "طعم الأصالة في كل تفصيلة"
      : "The Taste of Authenticity",
    heroText: isArabic
      ? "جودة تستحقها عائلتك، وطعم يجعل كل وجبة مميزة."
      : "Quality your family deserves. Taste that makes every meal special.",
    explore: isArabic ? "اكتشف منتجاتنا" : "Explore Products",
    aboutTitle: isArabic ? "حكاية جودة وثقة" : "A Story of Quality & Trust",
    aboutText: isArabic
      ? "في MHA نهتم بتقديم منتجات غذائية تجمع بين الجودة والطعم المميز، لأن التفاصيل الصغيرة تصنع الفرق."
      : "At MHA, we care about bringing you quality food products with exceptional taste. Because the little details make all the difference.",
    productsTitle: isArabic ? "اختار من منتجاتنا" : "Our Products",
    add: isArabic ? "أضف للسلة" : "Add to Cart",
    cart: isArabic ? "سلة المشتريات" : "Shopping Cart",
    empty: isArabic ? "السلة فارغة حالياً" : "Your cart is empty",
    total: isArabic ? "الإجمالي" : "Total",
    checkout: isArabic ? "اطلب عبر واتساب" : "Order via WhatsApp",
    contactTitle: isArabic ? "يسعدنا تواصلك" : "We'd Love to Hear From You",
    contactText: isArabic
      ? "للاستفسار عن منتجاتنا أو الطلبات، تواصل معنا."
      : "For product inquiries and orders, get in touch with us.",
    footer: isArabic ? "الجودة في كل تفصيلة." : "Quality in every detail.",
  };

  return (
    <div className="website" dir={isArabic ? "rtl" : "ltr"}>
      <nav className="navbar">
        <a className="logo" href="#home">MHA<span>.</span></a>

        <div className="nav-links">
          <a href="#home">{t.home}</a>
          <a href="#about">{t.about}</a>
          <a href="#products">{t.products}</a>
          <a href="#contact">{t.contact}</a>
        </div>

        <div className="nav-actions">
          <button
            className="language-btn"
            onClick={() => setLanguage(isArabic ? "en" : "ar")}
          >
            {isArabic ? "EN" : "عربي"}
          </button>

          <button className="cart-btn" onClick={() => setCartOpen(true)}>
            🛒 <span>{cart.reduce((s, i) => s + i.quantity, 0)}</span>
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">MHA FOOD PRODUCTS</span>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <a href="#products" className="main-btn">{t.explore} ↗</a>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <img
              src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=900"
              alt="Food ingredients"
            />
          </div>
          <div className="floating-note">PURE QUALITY<br />MHA</div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-mark">MHA</div>
        <div>
          <span className="eyebrow">OUR STORY</span>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
        </div>
      </section>

      <section className="products" id="products">
        <div className="section-heading">
          <span className="eyebrow">DISCOVER MHA</span>
          <h2>{t.productsTitle}</h2>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name[language]} />
              </div>
              <div className="product-info">
                <span className="product-size">{product.size}</span>
                <h3>{product.name[language]}</h3>
                <p>{product.desc[language]}</p>
                <div className="product-bottom">
                  <strong>{product.price} EGP</strong>
                  <button onClick={() => addToCart(product)}>
                    + {t.add}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <a className="main-btn" href="https://wa.me/" target="_blank" rel="noreferrer">
          WhatsApp ↗
        </a>
      </section>

      <footer>
        <a className="logo" href="#home">MHA<span>.</span></a>
        <p>{t.footer}</p>
        <small>© 2026 MHA. All rights reserved.</small>
      </footer>

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>{t.cart}</h2>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">{t.empty}</p>
            ) : (
              cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <h3>{item.name[language]}</h3>
                    <p>{item.price} EGP</p>
                    <div className="quantity">
                      <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <strong>{item.price * item.quantity} EGP</strong>
                </div>
              ))
            )}

            <div className="cart-total">
              <strong>{t.total}</strong>
              <strong>{total} EGP</strong>
            </div>

            <button
              className="main-btn checkout-btn"
              disabled={cart.length === 0}
              onClick={() => {
                const message = cart.map(
                  (item) => `${item.name[language]} x ${item.quantity}`
                ).join("\n");
                const url = `https://wa.me/?text=${encodeURIComponent(
                  `${message}\n${t.total}: ${total} EGP`
                )}`;
                window.open(url, "_blank");
              }}
            >
              {t.checkout}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
