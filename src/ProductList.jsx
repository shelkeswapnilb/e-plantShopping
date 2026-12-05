import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

export const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image:
          'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
        description:
          'Produces oxygen at night while filtering common indoor air toxins.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image:
          'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
        description:
          'Easy-to-grow cascading foliage that removes formaldehyde and xylene.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image:
          'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
        description:
          'Graceful white blooms that purify indoor air and thrive in low light.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image:
          'https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg',
        description:
          'Lush, feathery fronds that naturally humidify and cleanse room air.',
        cost: '$20',
      },
      {
        name: 'Rubber Plant',
        image:
          'https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg',
        description:
          'Bold glossy leaves that absorb airborne pollutants with minimal care.',
        cost: '$17',
      },
      {
        name: 'Areca Palm',
        image:
          'https://cdn.pixabay.com/photo/2019/08/29/16/09/palm-4439340_1280.jpg',
        description:
          'Tropical indoor palm that boosts humidity and brightens living spaces.',
        cost: '$22',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image:
          'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop',
        description:
          'Calming floral aroma known to promote relaxation and restful sleep.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image:
          'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop',
        description:
          'Sweet-scented star-shaped blossoms that fill rooms with gentle fragrance.',
        cost: '$18',
      },
      {
        name: 'Rosemary',
        image:
          'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
        description:
          'Invigorating woody culinary herb that thrives on sunny windowsills.',
        cost: '$15',
      },
      {
        name: 'Mint',
        image:
          'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
        description:
          'Refreshing aromatic foliage ideal for teas, cooking, and fresh indoor scent.',
        cost: '$12',
      },
      {
        name: 'Lemon Balm',
        image:
          'https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg',
        description:
          'Bright citrus-scented leaves known for soothing tea infusions.',
        cost: '$14',
      },
      {
        name: 'Hyacinth',
        image:
          'https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg',
        description:
          'Vibrant spring-blooming clusters prized for their rich perfume.',
        cost: '$22',
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image:
          'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop',
        description:
          'Drought-tolerant glossy foliage that thrives in low light and infrequent watering.',
        cost: '$25',
      },
      {
        name: 'Pothos',
        image:
          'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
        description:
          'Fast-growing trailing vine adaptable to almost any indoor condition.',
        cost: '$10',
      },
      {
        name: 'Cast Iron Plant',
        image:
          'https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg',
        description:
          'Nearly indestructible deep-green leaves tolerant of neglect and shade.',
        cost: '$20',
      },
      {
        name: 'Aloe Vera',
        image:
          'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg',
        description:
          'Resilient succulent containing soothing gel for minor skin irritations.',
        cost: '$14',
      },
      {
        name: 'Jade Plant',
        image:
          'https://cdn.pixabay.com/photo/2018/07/14/15/27/crassula-3537801_1280.jpg',
        description:
          'Long-lived tabletop succulent with thick, water-storing leaves.',
        cost: '$16',
      },
      {
        name: 'Succulents Mix',
        image:
          'https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg',
        description:
          'Compact desert beauties requiring bright light and minimal watering.',
        cost: '$18',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    const syncedState = {};
    cartItems.forEach((item) => {
      syncedState[item.name] = true;
    });
    setAddedToCart(syncedState);
  }, [cartItems]);

  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prevState) => ({
      ...prevState,
      [product.name]: true,
    }));
  };

  return (
    <div>
      <nav className="navbar">
        <a href="#home" className="navbar-brand" onClick={handleHomeClick}>
          <img
            src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
            alt="Paradise Nursery Logo"
          />
          <div>
            <h3>Paradise Nursery</h3>
            <i>Where Green Meets Serenity</i>
          </div>
        </a>

        <div className="navbar-links">
          <a href="#home" className="nav-link" onClick={handleHomeClick}>
            Home
          </a>
          <a
            href="#plants"
            className={`nav-link ${!showCart ? 'active' : ''}`}
            onClick={handlePlantsClick}
          >
            Plants
          </a>
          <a
            href="#cart"
            className="cart-link"
            onClick={handleCartClick}
            aria-label="Shopping Cart"
          >
            <span className="cart-icon-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                width="32"
                height="32"
                fill="none"
              >
                <circle cx="80" cy="216" r="12" fill="#ffffff" />
                <circle cx="184" cy="216" r="12" fill="#ffffff" />
                <path
                  d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                  stroke="#ffffff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="14"
                />
              </svg>
              <span className="cart-quantity-count">
                {calculateTotalQuantity()}
              </span>
            </span>
            <span>Cart</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj) => (
            <section className="category-section" key={categoryObj.category}>
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="product-list">
                {categoryObj.plants.map((plant) => {
                  const isAdded = Boolean(addedToCart[plant.name]);
                  return (
                    <div className="product-card" key={plant.name}>
                      <h3 className="product-title">{plant.name}</h3>
                      <img
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                      />
                      <div className="product-cost">{plant.cost}</div>
                      <p className="product-description">{plant.description}</p>
                      <button
                        className={`product-button ${
                          isAdded ? 'added-to-cart' : ''
                        }`}
                        disabled={isAdded}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;