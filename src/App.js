import './App.css';
import Nav from './nav'
import Header from './header';
import Text from './text';
import Product from './product';
import LogoLoop from './LogoLoop';
import Headerr from './headerr';
import TextCarousel from "./TextCarousel";
import Footer from "./Footer";
import { FOCUSABLE_SELECTOR } from '@testing-library/user-event/dist/utils';
import Mazen from "./mazen"
import Yosof from "./yosof"
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"; // 🆕 مضافة Link هنا عشان الروابط
import ProductDetails from "./ProductDetails"; // 🆕 صفحة التفاصيل الجديدة
import Cart from "./cart" // 🆕 تأكد إن الملف موجود

const techLogos = [
  {
    node: <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#efe8e8ff' }}>
      <h3>PRINT</h3>
      <p style={{ fontWeight: '300', fontSize: '15px' }}>"mud rethinks dog care with<br /> instict interaction and ethics <br />in mind."</p>
    </span>
  },
  {
    node: <span style={{ textAlign: 'center', fontSize: '18px', fontWeight: 'bold', color: '#fef9f9ff' }}><h3>
      THE : FUTERE : LAPORATORY
    </h3>
      <p style={{ fontWeight: '300', fontSize: '15px' }} >“Mud™ signals a new era for the<br /> pet industry.”</p>
    </span>
  },
  {
    node: <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#fffcfcff' }}>
      <h3> d & ad <br />awards <br />2025
      </h3>
      <p style={{ fontWeight: '300', fontSize: '15px' }}>“Best New Brand 2025.”</p>
    </span>
  },

  {
    node: <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#fbf4f4ff' }}>
      <h2>
        DESIGN <br />WEEK
      </h2>
      <p style={{ fontWeight: '300', fontSize: '15px' }}>“One of my (and everyone's) <br />favourite projects of the year.”</p>
    </span>
  },
  {
    node: <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#fcf9f9ff' }}>
      <h3> CREATIVE BOOM</h3>
      <p style={{ fontWeight: '300', fontSize: '15px' }}>“Product that puts dogs first.”</p>
    </span>
  }
];

function App() {
  return (
    <Router>
      <Routes>
        {/* الصفحة الرئيسية */}
        <Route
          path="/"
          element={
            <>
              <div className="App">
                <Nav />
                <Header />
                <Text />
                <div id="shop">
                <Product />
                </div>
                <div style={{ textAlign: 'center', height: '400px', position: 'relative', overflow: 'hidden' }}>
                  <LogoLoop
                    style={{ textAlign: 'center' }}
                    logos={techLogos}
                    speed={60}
                    direction="left"
                    logoHeight={48}
                    gap={40}
                    pauseOnHover={false}
                    scaleOnHover
                    fadeOut
                    fadeOutColor="#ffffff"
                    ariaLabel="Technology partners"
                  />
                </div>
                <Headerr />
              </div>

              <section className='section3'  id="magazine">
                <div className='section3-div1'>
                  <img src="https://cdn.shopify.com/s/files/1/0881/8609/3907/files/mud_difference_block.png?v=1750576300" alt="" />
                </div>
                <div className='section3-div2'>
                  <TextCarousel />
                </div>
              </section>

              <section className='section5'>
                <div className='section5-div1'>
                  <h1>
                    TESTED ON ANIMALS.<br />
                    THEY LOVE IT.
                  </h1>
                </div>
                <div className='section5-div2'>
                  <a href="http://">
                    <button>
                      SHOP ALL
                      <svg fill="none" height="8" viewBox="0 0 11 8" width="11" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.807 5.143 7.63 2.286V4.57H1.27V0H0v5.714h7.629V8l3.178-2.857Z" fill="#f9f5f5ff"></path>
                      </svg>
                    </button>
                  </a>
                </div>
              </section>

              <section className='section6'>
                <video autoPlay loop muted playsInline className="bg-video">
                  <source
                    src="https://checkout.moremud.co/cdn/shop/videos/c/vp/57207032dbb64604b9eafd6248c8754e/57207032dbb64604b9eafd6248c8754e.HD-1080p-7.2Mbps-49826205.mp4"
                    type="video/mp4"
                  />
                </video>
                <div className='section6-div1'>
                  <h1>
                    THEY’RE <br /> DOGS.
                  </h1>
                  <span>AND WE’RE NOT HERE<br />  TO CHANGE THAT.</span>
                </div>
              </section>

              <Yosof />
              <Mazen />
              <div id="about">
              <Footer />
              </div>
            </>
          }
        />

        {/* صفحة التفاصيل */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* 🆕 صفحة العربة */}
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
     
  );
}

export default App;