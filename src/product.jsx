import { Link } from "react-router-dom";
import './product.css';

const Product = () => {
  const products = [
    { 
      id: 1, 
      name: "Everyday Wash for Dirty Dogs", 
      price: "£21.00",
      className: "img1"
    },
    { 
      id: 2, 
      name: "Mini Everyday Wash for Dirty Dogs", 
      price: "£9.00",
      className: "img2"
    },
    { 
      id: 3, 
      name: "Everyday Wash for Dirty Dogs Set", 
      price: "£24.00",
      className: "img3"
    }
  ];

  return (
    <section>
      <div className="title">
        <h1>Shop Everyday Wash</h1>
      </div>

      <div className="card">
        {products.map((item) => (
          <div className="card-item" key={item.id}>
            {/* الصورة الخلفية */}
            <Link to={`/product/${item.id}`} className={item.className}></Link>

            {/* التفاصيل */}
            <div className="details">
              <div className="content">
                <h3>{item.name}</h3>
                <h4>{item.price}</h4>
              </div>

              <div className="buttons">
                <Link to={`/product/${item.id}`}>
                  <button className="btn1">
                    LEARN MORE
                    <svg
                      fill="none"
                      height="8"
                      viewBox="0 0 11 8"
                      width="11"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10.807 5.143 7.63 2.286V4.57H1.27V0H0v5.714h7.629V8l3.178-2.857Z"
                        fill="#000"
                      ></path>
                    </svg>
                  </button>
                </Link>

                <button className="btn2">ADD TO CART</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Product;
