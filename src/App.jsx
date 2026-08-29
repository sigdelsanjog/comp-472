import './App.css'

function App() {
    return (
      <main>
        <nav className="site-nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Kathmandu University AI home">
            <span className="brand-mark">KU</span>
            <span>Kathmandu University</span>
          </a>
          <a className="nav-link" href="#course">Explore the course <span aria-hidden="true">↗</span></a>
        </nav>

        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Department of Computer Science</p>
            <h1>Artificial<br /><em>Intelligence</em></h1>
            <p className="hero-intro">Learn to build intelligent systems that understand the world and make it better.</p>
            <a className="primary-button" href="#course">Discover the programme <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art" aria-label="Abstract neural network illustration" role="img">
            <div className="art-label">EST. 1991<br />Dhulikhel, Nepal</div>
            <div className="network network-one"><i /><i /><i /></div>
            <div className="network network-two"><i /><i /><i /><i /></div>
            <div className="art-core">AI<span>01</span></div>
          </div>
        </section>

        <section className="course-section" id="course">
          <div className="section-heading">
            <p className="eyebrow dark"><span className="eyebrow-dot" /> The programme</p>
            <h2>Think deeply.<br /><span>Build boldly.</span></h2>
          </div>
          <div className="course-detail">
            <p>From machine learning fundamentals to real-world intelligent applications, this course gives you the concepts, craft, and confidence to shape what comes next.</p>
            <div className="course-meta">
              <div><strong>01</strong><span>Undergraduate course</span></div>
              <div><strong>04</strong><span>Years of study</span></div>
              <div><strong>∞</strong><span>Possibilities</span></div>
            </div>
          </div>
        </section>

        <footer><span>School of Engineering</span><span>Kathmandu University <b>·</b> Nepal</span></footer>
      </main>
    )
}

export default App
