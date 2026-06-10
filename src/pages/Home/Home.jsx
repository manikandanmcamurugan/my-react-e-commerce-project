import React, { useEffect, useState } from 'react';
import Banner from '../../components/Banner/Banner';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import productService from '../../services/productService';
import Loader from '../../components/Loader/Loader';
import Brands from '../../components/Brands/Brands';
import './Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await productService.getProducts();
        const categoryRes = await productService.getCategories();
        setProducts(productRes.data);
        setCategories(categoryRes.data.filter(c => c !== 'All'));
      } catch (error) {
        console.error("Error fetching home data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="home-page">
      <Banner />

      {/* Categories Section */}
      <section className="section container">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <p>Explore our wide range of categories</p>
        </div>
        <div className="grid grid-4 text-center">
          {categories.map(category => (
            <CategoryCard key={category} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-alt">
        <div className="section container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Our handpicked selections for you</p>
          </div>
          <div className="grid grid-4">
            {products.filter(p => p.isFeatured).slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section container">
        <div className="section-header">
          <h2>New Arrivals</h2>
          <p>Fresh drops just for you</p>
        </div>
        <div className="grid grid-4">
          {products.filter(p => p.isNewArrival).slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-alt">
        <div className="section container">
          <div className="section-header">
            <h2>Best Sellers</h2>
            <p>Most loved by our community</p>
          </div>
          <div className="grid grid-4">
            {products.filter(p => p.isBestSeller).slice(0, 8).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <Brands />

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container newsletter-box">
          <h2>Join Our Newsletter</h2>
          <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
