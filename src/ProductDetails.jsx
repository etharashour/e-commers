import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css"; // ✅ هننشئ الملف ده تحت
import Nav from "./nav"
import Footer from "./Footer"
import Product from './product';
const products = [
  {
    id: 1,
    name: "Everyday Wash for Dirty Dogs",
    price: "£21.00",
    desc: "A skin-soothing, odour-neutralising wash for dogs who live dirty.",
    img: "https://cdn.shopify.com/s/files/1/0881/8609/3907/files/250118_Mud_still-life_launch6492.jpg?v=1743891979",
  },
  {
    id: 2,
    name: "Mini Everyday Wash for Dirty Dogs",
    price: "£9.00",
    desc: "Pocket-sized. For dirty dogs, anywhere.",
    img: "https://cdn.shopify.com/s/files/1/0881/8609/3907/files/minis_all_together_f3_0fe3a2da-134a-4fa1-b2c9-cd6a0a2a1c14.jpg?v=1743871831",
  },
  {
    id: 3,
    name: "Everyday Wash for Dirty Dogs Set",
    price: "£24.00",
    desc: "One for home, one for travel. Save 20%.",
    img: "https://cdn.shopify.com/s/files/1/0881/8609/3907/files/250118_Mud_still-life_launch6492_35.jpg?v=1743874650",
  },
];

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>المنتج غير موجود</h2>;

  return (
    <div className="details-container">
<Nav/>
      <div className="details-card">
        <div className="details-img">
          <img src={product.img} alt={product.name} />
        </div>
        <div className="details-info">
          <h1>{product.name}</h1>
          <p className="desc">{product.desc}</p>
          <h2 className="price">{product.price}</h2>
          <div className="buttons">
            <button className="btn1">Add to Cart</button>
            <Link to="/"><button className="btn2">Back to Home</button></Link>
          </div>
        </div>
      </div>
      < Product/>
        <Footer/>
    </div>

   
  
  );
}
