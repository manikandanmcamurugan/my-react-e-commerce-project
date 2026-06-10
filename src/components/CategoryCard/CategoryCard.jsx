import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  const images = {
    'electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=600',
    'jewelery': 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600',
    "men's clothing": 'https://i.pinimg.com/736x/99/1b/de/991bdee5a59de2a7fd3d169eb4567bc3.jpg',
    "women's clothing": 'https://i.pinimg.com/1200x/32/34/87/3234873198e976d96c16ff8b3339b668.jpg',
    "Electronics": 'https://i.pinimg.com/1200x/e1/22/34/e122343ac7ddb125851689e1fb05cc4a.jpg',
    "Footwear": 'https://i.pinimg.com/1200x/ac/8d/fd/ac8dfdcbc4d776e825956d36ee359467.jpg',
    "Apparel": 'https://i.pinimg.com/736x/60/f8/4a/60f84a41757d10458fa4489f6a4a2230.jpg',
    "Accessories": 'https://i.pinimg.com/736x/1c/c8/f5/1cc8f58797ed911aef8e08987f4e346f.jpg',
    "Home Decor": 'https://i.pinimg.com/736x/1f/6f/8f/1f6f8f98e43574874e6e23c2caef6de7.jpg',
    "bags": 'https://i.pinimg.com/736x/db/b6/69/dbb669628b71505ea842ba134bdce7db.jpg',
    "kid's fashion": 'https://i.pinimg.com/736x/ea/1f/ac/ea1facc2d43fe8389f7118ca71bf1c4c.jpg',
    "sports & fitness": 'https://i.pinimg.com/736x/56/33/9f/56339f6ed785143370111d323f0450f8.jpg',
    "vehicles": 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=600'
  };

  return (
    <Link to={`/products?category=${category}`} className="category-card">
      <div className="category-image">
        <img src={images[category] || images['All']} alt={category} />
        <div className="category-overlay">
          <h3>{category}</h3>
          <span>Shop Now</span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
