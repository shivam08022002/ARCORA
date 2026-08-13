import './about-section.css';

const milestoneTimeline = [
  { year: '2012', title: 'Studio Founded', description: 'ARCORA established in San Francisco by Aoi Yamada with a focus on timber-glass residential architecture.' },
  { year: '2016', title: 'Lisbon Expansion', description: 'Opened Lisbon studio led by Sofia Almeida to spearhead European stone restoration & adaptive reuse projects.' },
  { year: '2020', title: 'Biophilic Urbanism', description: 'Marcus Chen joined as principal to expand into high-rise tropical biophilic campus architecture in Asia.' },
  { year: '2024', title: 'Global Recognition', description: 'Awarded RIBA International Award of Excellence and CASBEE S-Rank certification across multi-continent practice.' },
];

export default function AboutSection() {
  return (
    <section id="about" className="pk-abt-section">
      <div className="pk-abt-container">
        <div className="pk-abt-header">
          <span className="pk-abt-eyebrow">About the Practice</span>
          <h2 className="pk-abt-title">
            Architecture for the way life is <em style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontWeight: 300, color: '#D4B07B' }}>lived</em>.
          </h2>
          <p className="pk-abt-intro">
            Founded in 2012, ARCORA is an international architecture and design practice based in Mumbai, Lisbon, Tokyo, and San Francisco. We work at the intersection of architecture, interior craft, and ecological landscape — creating buildings that belong entirely to their place.
          </p>
        </div>

        {/* Milestones */}
        <div className="pk-abt-milestones-grid">
          {milestoneTimeline.map((item, i) => (
            <div key={i} className="pk-abt-milestone-card">
              <div>
                <span className="pk-abt-year">{item.year}</span>
                <h3 className="pk-abt-milestone-title">{item.title}</h3>
                <p className="pk-abt-milestone-desc">
                  {item.description}
                </p>
              </div>
              <div className="pk-abt-line" />
            </div>
          ))}
        </div>

        {/* Principal Partners */}
        <div className="pk-abt-partners-section">
          <h3 className="pk-abt-partners-title">Principal Leadership</h3>
          <div className="pk-abt-partners-grid">
            {[
              { name: 'Aoi Yamada', role: 'Design Principal — Tokyo / SF', bio: 'Former associate at Kengo Kuma & Associates. Specialist in timber joinery, glass envelope engineering, and passive solar design.' },
              { name: 'Marcus Chen', role: 'Managing Partner — Singapore / Mumbai', bio: 'Pioneered biophilic tower design across Southeast Asia. Master of engineering, structural diagrids, and sustainable urbanism.' },
              { name: 'Sofia Almeida', role: 'Interior & Heritage Lead — Lisbon', bio: 'Specialist in 18th-century stone restoration, custom mortise-and-tenon joinery, and adaptive reuse.' },
            ].map((person, idx) => (
              <div key={idx} className="pk-abt-partner-card">
                <span className="pk-abt-eyebrow" style={{ fontSize: 10 }}>0{idx + 1} / Partner</span>
                <h4 className="pk-abt-partner-name">{person.name}</h4>
                <p className="pk-abt-partner-role">{person.role}</p>
                <p className="pk-abt-partner-bio">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
