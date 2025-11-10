import React from 'react';
import './Footer.css';
import SubscribeForm from './SubscribeForm';

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <section className="newsletter">
        <h2>Subscribe to our newsletter</h2>
        <p>Enjoy £20 off* your first order when you spend £200 or more<br />and receive our offers and news.</p>
      <SubscribeForm/>
      </section>
        <div className="footer-main-sections">

          
          {/* Practical information */}
          <div className="footer-section">
            <h3>Practical information</h3>
            <ul>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">Delivery and returns</a></li>
              <li><a href="#">Our materials</a></li>
              <li><a href="#">Care</a></li>
              <li><a href="#">Frequently asked questions</a></li>
              <li><a href="#">Terms and Conditions</a></li>
              <li><a href="#">Legal notices</a></li>
              <li><a href="#">Data protection</a></li>
              <li><a href="#">Cookie preference</a></li>
            </ul>
          </div>

          {/* Our advantages */}
          <div className="footer-section">
            <h3>Our advantages</h3>
            <ul>
              <li><a href="#">5 year Warranty</a></li>
              <li><a href="#">Free returns within 60 days</a></li>
              <li><a href="#">Delivery to your room of choice</a></li>
              <li><a href="#">Loyalty Programme</a></li>
              <li><a href="#">Gift card</a></li>
            </ul>
          </div>

          {/* Our commitments */}
          <div className="footer-section">
            <h3>Our commitments</h3>
            <ul>
              <li><a href="#">About us</a></li>
              <li><a href="#">Our CSR commitments</a></li>
              <li><a href="#">Eco-rating</a></li>
              <li><a href="#">FAQs Sustainable Development</a></li>
              <li><a href="#">Certification FSC®</a></li>
              <li><a href="#">The circular Atelier</a></li>
              <li><a href="#">Our FSC® certified products</a></li>
            </ul>
          </div>

          {/* Inspiration */}
          <div className="footer-section">
            <h3>Inspiration</h3>
            <ul>
              <li><a href="#">You and Coconvali</a></li>
              <li><a href="#">Our catalogues</a></li>
              <li><a href="#">Newsletter</a></li>
              <li><a href="#">Social networks</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Pinterest</a></li>
              <li><a href="#">Youtube</a></li>
              <li><a href="#">Media and collaborations</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Our customer reviews</a></li>
            </ul>
          </div>
        </div>

        {/* Business Space */}
        <div className="business-space">
          {/* <h3>Business Space</h3> */}
          <div className="category-grid">
            <div className="category">
              <h4>Living Room</h4>
              <ul>
                <li><a href="#">TV Stands</a></li>
                <li><a href="#">Coffee Tables</a></li>
                <li><a href="#">Console Tables</a></li>
                <li><a href="#">Bookcases</a></li>
                <li><a href="#">Sofa</a></li>
                <li><a href="#">Armchair & Bench</a></li>
                <li><a href="#">Side Tables</a></li>
                <li><a href="#">Mirrors</a></li>
              </ul>
            </div>
            <div className="category">
              <h4>Dining Room</h4>
              <ul>
                <li><a href="#">Sideboards</a></li>
                <li><a href="#">Dining Tables</a></li>
                <li><a href="#">Chairs</a></li>
                <li><a href="#">Cupboards</a></li>
                <li><a href="#">Kitchen Dressers and Cabinets</a></li>
                <li><a href="#">Mirrors</a></li>
              </ul>
            </div>
            <div className="category">
              <h4>Bathroom</h4>
              <ul>
                <li><a href="#">Bathroom washbasin unit</a></li>
                <li><a href="#">Compact Vanity unit</a></li>
                <li><a href="#">Washbasins</a></li>
                <li><a href="#">Cupboards</a></li>
                <li><a href="#">Bathroom Cabinet</a></li>
                <li><a href="#">Shelving</a></li>
                <li><a href="#">Mirrors</a></li>
                <li><a href="#">Towel Rail</a></li>
              </ul>
            </div>
            <div className="category">
              <h4>Bedroom</h4>
              <ul>
                <li><a href="#">Bed & Headboard</a></li>
                <li><a href="#">Bedside Tables</a></li>
                <li><a href="#">Chests of Drawers</a></li>
                <li><a href="#">Cupboards & Wardrobes</a></li>
                <li><a href="#">Console Tables</a></li>
                <li><a href="#">Bookcases</a></li>
                <li><a href="#">Office Desks</a></li>
                <li><a href="#">Mirrors</a></li>
              </ul>
            </div>
            <div className="category">
              <h4>Garden</h4>
              <ul>
                <li><a href="#">Garden Tables</a></li>
                <li><a href="#">Garden Chairs</a></li>
                <li><a href="#">Lounge Sets</a></li>
                <li><a href="#">Garden Furniture Set</a></li>
              </ul>
            </div>
            <div className="category">
              <h4>Payment</h4>
              <ul>
                <li><a href="#">Payment options Secure payment</a></li>
                {/* <li><a href="#">Secure payment</a></li> */}
              </ul>
            </div>
          </div>
          {/* Bottom section */}
        <div className="footer-bottom">
          
          <p>*Offer valid from 14/10/2025 until 27/10/2025. Cannot be used in conjunction with any other offer or code. Cannot be used on the Opéra de Paris collection. Discount code to be applied at the first step of your shopping basket.</p>
        </div>
        </div>

        
      </div>
    </footer>
  );
}

export default Footer;
