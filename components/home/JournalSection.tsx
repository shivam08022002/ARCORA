import { getAllArticles } from '@/lib/api';
import { BookOpen } from 'lucide-react';
import './journal-section.css';

export default function JournalSection() {
  const articles = getAllArticles().slice(0, 3);

  return (
    <section id="journal" className="pk-jrn-section">
      <div className="pk-jrn-container">
        {/* Header */}
        <div className="pk-jrn-header">
          <div className="pk-jrn-eyebrow">
            <BookOpen size={13} />
            <span>MONOGRAPH &amp; ESSAYS</span>
          </div>
          <h2 className="pk-jrn-title">
            Architectural Journal
          </h2>
          <p className="pk-jrn-subtitle">
            Perspectives on climate-responsive materiality, passive cooling engineering, and timber joinery from our studio principals.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="pk-jrn-grid">
          {articles.map((article) => (
            <div
              key={article.id}
              className="pk-jrn-card"
            >
              <div className="pk-jrn-card-top">
                <div className="pk-jrn-meta">
                  <span className="eyebrow" style={{ color: '#D4B07B', fontSize: 10 }}>{article.category}</span>
                  <span style={{ color: 'rgba(251,247,238,0.6)' }}>{article.readTimeMinutes} min read</span>
                </div>
                <h3 className="pk-jrn-card-title">
                  {article.title}
                </h3>
                <p className="pk-jrn-card-excerpt">
                  {article.excerpt}
                </p>
              </div>

              <div className="pk-jrn-card-footer">
                <span className="pk-jrn-author">By {article.author.name}</span>
                <span>{article.datePublished}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
