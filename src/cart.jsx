import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // 🆕 للزر اللي يرجع للرئيسية
import "./cart.css";

const Cart = () => {
  // بيانات العربة فارغة افتراضياً
  const [cartItems, setCartItems] = useState([]);

  // دالة لحذف عنصر (لو أضفت عناصر لاحقاً)
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // دالة لتغيير الكمية (لو أضفت عناصر لاحقاً)
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  // حساب الإجمالي (لو أضفت عناصر لاحقاً)
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart-page">
      {/* الخلفية الرئيسية مع الصورة */}
      <div className="cart-background">
        {/* صورة الكلب أو الخلفية - غيري الـ src لو عايزة صورة حقيقية */}
        <img 
          src="https://cdn.shopify.com/s/files/1/0881/8609/3907/files/DSC09771_colour11.jpg?v=1751186229" 
          alt="Dog enjoying Mud product" 
          className="background-image" 
        />
        
        {/* الـ Overlay الأبيض للعربة */}
        <div className="cart-overlay">
          <div className="empty-cart-message">
            <h2>Your bag is currently empty</h2>
            <p>Free UK shipping on orders over £40</p>
            <Link to="/" className="continue-shopping-btn">
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
      </div>

      {/* لو فيه عناصر، هتظهر هنا - حالياً مش هتظهر */}
      {cartItems.length > 0 && (
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="item-image" />
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>السعر: {item.price} جنيه</p>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <p>المجموع: {item.price * item.quantity} جنيه</p>
              </div>
              <button className="remove-btn" onClick={() => removeItem(item.id)}>حذف</button>
            </div>
          ))}
          <div className="cart-total">
            <h3>الإجمالي: {total} جنيه</h3>
            <button className="checkout-btn">الدفع الآن</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;