

import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>

      <div className="footer-container">

        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">ع</div>
              <span>عدسة</span>
            </Link>

            <p>
              مدونة متخصصة في فن التصوير الفوتوغرافي،
              نشارك معكم أسرار المحترفين ونصائح عملية
              لتطوير مهاراتكم.
            </p>

            <div className="footer-social">
              <a href="https://twitter.com/adasah" target="_blank" rel="noreferrer">𝕏</a>
              <a href="https://github.com/adasah" target="_blank" rel="noreferrer">⌘</a>
              <a href="https://linkedin.com/company/adasah" target="_blank" rel="noreferrer">in</a>
              <a href="https://youtube.com/@adasah" target="_blank" rel="noreferrer">▶</a>
            </div>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h3>استكشف</h3>
            <ul>
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/blog">المدونة</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-column">
            <h3>التصنيفات</h3>
            <ul>
              <li><Link to="/blog?category=إضاءة">إضاءة</Link></li>
              <li><Link to="/blog?category=بورتريه">بورتريه</Link></li>
              <li><Link to="/blog?category=مناظر طبيعية">مناظر طبيعية</Link></li>
              <li><Link to="/blog?category=تقنيات">تقنيات</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-column">
            <h3>ابقى على اطلاع</h3>
            <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>

            <form className="footer-form">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                required
              />
              <button type="submit">اشترك</button>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>© 2026 عدسة. صنع بكل ♥ جميع الحقوق محفوظة.</p>

          <div>
            <Link to="/privacy">سياسة الخصوصية</Link>
            <Link to="/terms">شروط الخدمة</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
