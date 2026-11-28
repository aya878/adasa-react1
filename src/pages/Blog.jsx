
import { useState, useEffect } from 'react';
import './Blog.css';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import data from '../data/posts.json';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Grid3X3, List } from 'lucide-react';

function Blog() {
    const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
const [category, setCategory] = useState(
  searchParams.get('category') || 'All'
);
useEffect(() => {
  setCategory(searchParams.get('category') || 'All');
  setCurrentPage(1);
}, [searchParams]);
const [view, setView] = useState('grid');
const [currentPage, setCurrentPage] = useState(1);
const postsPerPage = 6;
  const posts = data.posts;

  const categories = [
    'All',
    ...new Set(posts.map((post) => post.category))
  ];

const filteredPosts = posts
    .filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      post.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((post) =>
      category === 'All' || post.category === category
    )
const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

const startIndex = (currentPage - 1) * postsPerPage;

const currentPosts = filteredPosts.slice(
  startIndex,
  startIndex + postsPerPage
);
  return (
     
<main className="blog-page">

  {/* Blog Hero Section */}
  <section className="blog-hero">

    <div className="blog-hero-grid"></div>

    <div className="blog-hero-glow blog-hero-glow-one"></div>
    <div className="blog-hero-glow blog-hero-glow-two"></div>

    <div className="blog-hero-content">

      <span className="section-label">
        ▤ مدونتنا
      </span>

      <h1>
        استكشف <span className="gradient-text">مقالاتنا</span>
      </h1>

      <p>
        اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
      </p>

    </div>

  </section>

 
{/* Search & Filter Section */}
<section className="blog-toolbar">
  <div className="blog-toolbar-container">

    {/* Search Input */}
    <div className="blog-search">
      <span>⌕</span>
      <input
        type="text"
        placeholder="ابحث في المقالات..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />
    </div>

    {/* Categories */}
    <div className="blog-categories">
      {categories.map((item) => (
        <button
          key={item}
          className={category === item ? 'active' : ''}
          onClick={() => {
            setCategory(item);
            setSearchParams(
              item === 'All' ? {} : { category: item }
            );
            setCurrentPage(1);
          }}
        >
          {item === 'All' ? 'جميع المقالات' : item}
        </button>
      ))}
    </div>

<div className="blog-view-toggle">
  <button
    className={view === 'grid' ? 'active' : ''}
    onClick={() => setView('grid')}
    aria-label="Grid View"
  >
    <Grid3X3 size={20} />
  </button>

  <button
    className={view === 'list' ? 'active' : ''}
    onClick={() => setView('list')}
    aria-label="List View"
  >
    <List size={20} />
  </button>
</div>

  </div>
</section>

   
{/* Arti Count */}
<div className="blog-results-info">
  <p>
    عرض <strong>{filteredPosts.length}</strong> مقالة
  </p>
</div>
   
{/* Blog Arti */}
<section className={`blog-posts ${view === 'list' ? 'list-view' : 'grid-view'}`}>

  {currentPosts.map((post) => (
    <article className="blog-card" key={post.id}>

      {/* Arti Image */}
      <div className="blog-card-image">
        <img src={post.image} alt={post.title} />

        <span className="blog-card-category">
          {post.category}
        </span>
      </div>

      {/* Arti Content */}
      <div className="blog-card-content">

        <div className="blog-card-meta">
          <span>{post.date}</span>
          <span>📖 {post.readTime || '5 دقائق'}</span>
        </div>

        <h2>{post.title}</h2>

        <p>{post.excerpt}</p>

        <Link to={`/blog/${post.slug}`} className="blog-card-link">
          اقرأ المقال
          <span>←</span>
        </Link>

      </div>

    </article>
  ))}

</section>


  
{/* No Articles Found */}

{/* No Articles Found */}
{filteredPosts.length === 0 && (
  <p className="no-articles">
    لا توجد مقالات مطابقة للبحث.
  </p>
)}

{/* Pagination */}
{totalPages > 1 && (
  <div className="blog-pagination">

    <button
      className="pagination-arrow"
      onClick={() => setCurrentPage(currentPage - 1)}
      disabled={currentPage === 1}
      aria-label="الصفحة السابقة"
    >
      <ChevronRight size={20} />
    </button>

    <div className="pagination-pages">
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index + 1}
          className={currentPage === index + 1 ? 'active' : ''}
          onClick={() => setCurrentPage(index + 1)}
        >
          {index + 1}
        </button>
      ))}
    </div>

    <button
      className="pagination-arrow"
      onClick={() => setCurrentPage(currentPage + 1)}
      disabled={currentPage === totalPages}
      aria-label="الصفحة التالية"
    >
      <ChevronLeft size={20} />
    </button>

  </div>
)}



    </main>
  );
}

export default Blog;
