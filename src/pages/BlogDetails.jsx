
import { Link, useParams } from 'react-router-dom';
import data from '../data/posts.json';
import './BlogDetails.css';
import { Share2, Copy } from 'lucide-react';

function BlogDetails() {
  const { slug } = useParams();

  //البحث عن المقال باستخدام
  const post = data.posts.find((item) => item.slug === slug);
const relatedPosts = data.posts
  .filter(
    (item) =>
      item.category === post?.category &&
      item.id !== post?.id
  )
  .slice(0, 3);
  // لو المقال مش موجود
  if (!post) {
    return (
      <main className="blog-details-not-found">
        <h1>المقال غير موجود</h1>
        <Link to="/blog">العودة إلى المدونة</Link>
      </main>
    );
  }

  // تقسيم محتوى المقال إلى فقرات وعناوين
  const contentSections = post.content
    .split('\n\n')
    .filter((section) => section.trim() !== '');

  return (
    <main className="blog-details-page">
<section className="details-hero">
  <img
    className="details-hero-image"
    src={post.image}
    alt={post.title}
  />

  <div className="details-hero-overlay"></div>

  <div className="details-hero-content">

    <div className="details-breadcrumb">
      <Link to="/">الرئيسية</Link>
      <span> / </span>
      <Link to="/blog">المدونة</Link>
      <span> / </span>
      <span>{post.category}</span>
    </div>

    <span className="details-category">{post.category}</span>

    <div className="details-meta">
      <span>{post.date}</span>
      <span>{post.readTime}</span>
    </div>

    <h1>{post.title}</h1>

    <div className="details-author">
      <img src={post.author.avatar} alt={post.author.name} />

      <div>
        <h3>{post.author.name}</h3>
        <p>{post.author.role}</p>
      </div>
    </div>

  </div>
</section>

   <section className="details-layout">

  <div className="details-main-content">

    <div className="article-intro">
      <p>{post.excerpt}</p>
    </div>

    <div className="article-content">
      {contentSections.map((section, index) => (
        section.startsWith('## ') ? (
  <h2
  key={index}
  id={`section-${index}`}
>
  {section.replace('## ', '')}
</h2>
        ) : (
          <p key={index}>{section}</p>
        )
      ))}
    </div>
    <div className="article-tags">
  <h3>الوسوم:</h3>

  <div className="tags-list">
    {post.tags.map((tag, index) => (
      <span key={index}>{tag}</span>
    ))}
  </div>
</div>


<div className="article-share">

  <h3>
    <Share2 size={20} />
    شارك المقال
  </h3>

  <div className="share-buttons">

    <a
      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Share on X"
    >
      𝕏
    </a>

    <a
      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Share on LinkedIn"
    >
      in
    </a>

    <a
      href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + window.location.href)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Share on WhatsApp"
    >
      ◉
    </a>

    <button
      onClick={() => navigator.clipboard.writeText(window.location.href)}
      aria-label="Copy article link"
      title="نسخ الرابط"
    >
      <Copy size={18} />
    </button>

  </div>
</div>


<div className="article-author-card">

  <img
    src={post.author.avatar}
    alt={post.author.name}
  />

  <div className="article-author-info">
    <span>كاتب المقال</span>

    <h3>{post.author.name}</h3>

    <p className="author-role">{post.author.role}</p>

    <p className="author-bio">
      مصور محترف شغوف بمشاركة المعرفة والخبرات
      في عالم التصوير الفوتوغرافي.
    </p>
  </div>

</div>




  </div>
  <aside className="details-sidebar">

  <div className="sidebar-card">
    <h3>محتويات المقال</h3>

    <nav className="table-of-contents">
  {contentSections.map((section, index) => {
    if (!section.startsWith('## ')) return null;

    return (
      <a
        key={index}
        href={`#section-${index}`}
      >
        <span className="toc-number">
          {contentSections
            .slice(0, index + 1)
            .filter((item) => item.startsWith('## '))
            .length}
        </span>

        <span>{section.replace('## ', '')}</span>
      </a>
    );
  })}
</nav>
  </div>

<div className="sidebar-card sidebar-stats">

  <div className="stat-item">
    <span className="stat-icon">◷</span>
    <div>
      <p>{post.readTime}</p>
      <small>وقت القراءة</small>
    </div>
  </div>

  <div className="stat-item">
    <span className="stat-icon">▦</span>
    <div>
      <p>
        {new Date(post.date).toLocaleDateString('ar-EG', {
          day: 'numeric',
          month: 'long'
        })}
      </p>
      <small>تاريخ النشر</small>
    </div>
  </div>

</div>


<div className="sidebar-newsletter">

  <div className="newsletter-icon">
    ✉
  </div>

  <h3>لا تفوّت جديدنا</h3>

  <p>اشترك للحصول على أحدث المقالات</p>

  <Link to="/blog" className="sidebar-browse-link">
    تصفح المزيد ←
  </Link>

</div>

</aside>

</section>

{relatedPosts.length > 0 && (
  <section className="related-section">

    <div className="related-heading">
      <span>اكتشف المزيد</span>
      <h2>مقالات ذات صلة</h2>
      <p>تابع القراءة واكتشف المزيد من المقالات المشابهة</p>
    </div>

    <div className="related-grid">
      {relatedPosts.map((item) => (
        <Link
          to={`/blog/${item.slug}`}
          className="related-card"
          key={item.id}
        >
          <div className="related-image">
            <img src={item.image} alt={item.title} />
            <span>{item.category}</span>
          </div>

          <div className="related-content">
            <div className="related-meta">
              <span>{item.date}</span>
              <span>{item.readTime}</span>
            </div>

            <h3>{item.title}</h3>

            <p>{item.excerpt}</p>

            <span className="related-link">
              اقرأ المقال ←
            </span>
          </div>
        </Link>
      ))}
    </div>

  </section>
)}


    </main>
  );
}

export default BlogDetails;
