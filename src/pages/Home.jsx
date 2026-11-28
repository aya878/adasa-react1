
import { Link } from 'react-router-dom';
import data from '../data/posts.json';
import './Home.css';

function Home() {
const featuredPosts = data.posts
  .filter((post) => post.featured)
  .slice(0, 3);

const latestPosts = [...data.posts]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 3);

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-grid"></div>

        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="hero-content">

          <div className="section-label">
            <span className="status-dot"></span>
            مرحباً بك في عدسة
          </div>

          <h1>
            اكتشف <span className="gradient-text">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="hero-description">
            انغمس في أسرار المحترفين ونصائح عملية
            لتطوير مهاراتك في التصوير.
          </p>

          <div className="hero-buttons">
            <Link to="/blog" className="btn-primary">
              استكشف المقالات ←
            </Link>

            <a href="#featured" className="btn-secondary">
              اعرف المزيد
            </a>
          </div>

          <div className="hero-stats">

            <div className="stat-card">
              <span>▤</span>
              <h3>+50</h3>
              <p>مقالة</p>
            </div>

            <div className="stat-card">
              <span>♙</span>
              <h3>+10ألف</h3>
              <p>قارئ</p>
            </div>

            <div className="stat-card">
              <span>▣</span>
              <h3>4</h3>
              <p>تصنيفات</p>
            </div>

            <div className="stat-card">
              <span>✎</span>
              <h3>6</h3>
              <p>كاتب</p>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="featured-section" id="featured">

        <div className="section-heading">
          <div>
            <span className="section-label">مميز</span>
            <h2>مقالات مختارة</h2>
            <p>محتوى منتقى لبدء رحلة تعلمك</p>
          </div>

          <Link to="/blog" className="view-all-btn">
            عرض الكل ←
          </Link>
        </div>

        <div className="featured-list">

          {featuredPosts.map((post) => (
            <article className="featured-card" key={post.id}>

              <Link to={`/blog/${post.slug}`} className="featured-image">
                <img src={post.image} alt={post.title} />

                <span className="featured-badge">
                  ★ مميز
                </span>
              </Link>

              <div className="featured-info">

                <div className="post-meta">
                  <span>{post.category}</span>
                  <span>{post.readTime} دقائق للقراءة</span>
                </div>

                <h3>
                  <Link to={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>

                <p>{post.excerpt}</p>

                <div className="featured-author">
                  <div className="author-info">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                    />

                    <div>
                      <strong>{post.author.name}</strong>
                      <small>{post.date}</small>
                    </div>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    اقرأ المقال ←
                  </Link>
                </div>

              </div>
            </article>
          ))}

        </div>
      </section>
      
      {/* Categories Section */}
      <section className="categories-section">

        <div className="categories-heading">
          <span className="section-label">التصنيفات</span>
          <h2>استكشف حسب الموضوع</h2>
          <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>

        <div className="categories-grid">

          {[
            { name: 'إضاءة', count: 3, icon: '☀' },
            { name: 'بورتريه', count: 3, icon: '♙' },
            { name: 'مناظر طبيعية', count: 2, icon: '⌁' },
            { name: 'تقنيات', count: 5, icon: '☷' },
            { name: 'معدات', count: 3, icon: '📷' },
          ].map((category) => (
            <Link
              to={`/blog?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
            >
              <div className="category-icon">
                {category.icon}
              </div>

              <h3>{category.name}</h3>
              <p>{category.count} مقالة</p>

              <span className="category-arrow">←</span>
            </Link>
          ))}

        </div>
      </section>
      
      {/* Latest Articles Section */}
      <section className="latest-section">

        <div className="latest-heading">
          <div>
            <span className="section-label">الأحدث</span>
            <h2>أحدث المقالات</h2>
            <p>محتوى جديد طازج من المطبعة</p>
          </div>

          <Link to="/blog" className="latest-view-all">
            عرض جميع المقالات ←
          </Link>
        </div>

        <div className="latest-grid">

          {latestPosts.map((post) => (
            <article className="latest-card" key={post.id}>

              <Link to={`/blog/${post.slug}`} className="latest-card-link">

                <div className="latest-image">
                  <img src={post.image} alt={post.title} />

                  <span className="latest-category">
                    {post.category}
                  </span>
                </div>

                <div className="latest-info">

                  <div className="latest-meta">
                    <span>{post.readTime} دقائق للقراءة</span>
                    <span>{post.date}</span>
                  </div>

                  <h3>{post.title}</h3>

                  <p>{post.excerpt}</p>

                  <div className="latest-author">

                    <div className="latest-author-info">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                      />

                      <div>
                        <strong>{post.author.name}</strong>
                        <small>{post.author.role}</small>
                      </div>
                    </div>

                    <span className="latest-arrow">←</span>

                  </div>

                </div>
              </Link>

            </article>
          ))}

        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="newsletter-section">

        <div className="newsletter-glow"></div>

        <div className="newsletter-container">
          <div className="newsletter-box">

            <div className="newsletter-icon">
              ✉
            </div>

            <h2>
              اشترك في <span className="gradient-text">نشرتنا الإخبارية</span>
            </h2>

            <p className="newsletter-description">
              احصل على نصائح التصوير الحصرية ودروس جديدة
              مباشرة في بريدك الإلكتروني
            </p>

            <form className="newsletter-form">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                required
              />

              <button type="submit">
                اشترك الآن
              </button>
            </form>

            <div className="newsletter-benefits">
              <span>انضم لـ <strong>+10,000</strong> مصور</span>
              <span>بدون إزعاج</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>

          </div>
        </div>

      </section>




    </main>
  );
}

export default Home;


