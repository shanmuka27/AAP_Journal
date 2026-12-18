import './Publications.css'

function Publications() {
  return (
    <div className="publications-page">
      <div className="page-header">
        <div className="container">
          <h1>Publications</h1>
          <p>Browse our published research and explore interdisciplinary scholarship</p>
        </div>
      </div>

      <section>
        <div className="container">
          <details className="issue-section release-dropdown" open>
            <summary>Volume II, Issue I (Fall 2026)</summary>
            <div className="issue-header"><p>Published December 18, 2026</p></div>
            <div className="inaugural-message">
              <p>We are proud to present Volume II, Issue I of Audi Alteram Partem: Journal of Law, Science, and Society. As we begin our second year of publication, we continue our commitment to showcasing interdisciplinary scholarship at the intersection of law, science, and society. In this issue, our contributors explore a diverse range of topics, from mortgage lending and constitutional privacy to racial inequality, criminal justice, and the role of artificial intelligence in education. Together, these seven papers reflect the breadth of student research across disciplines.</p>
              <p>We invite you to engage with this issue and to share any thoughts or feedback with us at <a href="mailto:aap.journal.edu@gmail.com">aap.journal.edu@gmail.com</a>. Thank you for reading!</p>
            </div>
            <div className="download-section">
              <div className="download-content">
                <div className="download-text"><h3>Volume II, Issue I</h3><p>Access the full Fall 2026 publication</p></div>
                <a href="/volume2-issue1.pdf" className="download-button" target="_blank" rel="noopener noreferrer">Read Full Issue</a>
              </div>
            </div>
          </details>
          <details className="issue-section release-dropdown">
            <summary>Volume I, Issue II (Winter 2026)</summary>
            <div className="issue-header">
              <h2>Volume I, Issue II</h2>
              <p>Published: June 30th, 2026</p>
            </div>

            <div className="inaugural-message">
              <p>
                We are proud to present Volume 1, Issue 2 of Audi Alteram Partem: Journal of Law, Science, and Society.
                As we conclude our inaugural year, this issue continues our commitment to showcasing interdisciplinary scholarship at the intersection of law, science, and society.
                Our contributors explore a diverse range of topics, from criminology and international relations to cybersecurity, demonstrating the breadth and relevance of student research.
              </p>
              <p>
                We invite you to engage with this volume and to share any thoughts or
                feedback with us at <a href="mailto:aap.journal.edu@gmail.com">aap.journal.edu@gmail.com</a>.
                Thank you for reading!
              </p>
            </div>

            {/* Download Section */}
            <div className="download-section">
              <div className="download-icon">📚</div>
              <div className="download-content">
                <div className="download-text">
                  <h3>Download Complete Issue</h3>
                  <p>Access the full Volume I, Issue II publication</p>
                </div>
                <a
                  href="/volume1-issue2.pdf"
                  download="AAP-Volume-1-Issue-2.pdf"
                  className="download-button"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  Download PDF
                </a>
              </div>
            </div>
          </details>
          <details className="issue-section release-dropdown">
            <summary>Volume I, Issue I (Fall 2025)</summary>
            <div className="issue-header">
              <h2>Volume I, Issue I</h2>
              <p>Published: December 15th, 2025</p>
            </div>

            <div className="inaugural-message">
              <p>
                We are thrilled to present the inaugural issue of <em>Audi Alteram Partem: Journal
                of Law, Science, and Society</em>. This first edition brings together a collection of
                interdisciplinary scholarship exploring the evolving intersections of law, science,
                technology, and social systems. Our contributors examine topics ranging from the legal
                and ethical implications of emerging artificial intelligence tools to public health
                policy challenges to the social impact of forensic science practices.
              </p>
              <p>
                We invite you to engage with our very first volume and to share any thoughts or
                feedback with us at <a href="mailto:aap.journal.edu@gmail.com">aap.journal.edu@gmail.com</a>.
                Thank you for joining us at the beginning of this new chapter!
              </p>
            </div>

            {/* Download Section */}
            <div className="download-section">
              <div className="download-icon">📚</div>
              <div className="download-content">
                <div className="download-text">
                  <h3>Download Complete Issue</h3>
                  <p>Access the full Volume I, Issue I publication</p>
                </div>
                <a
                  href="/volume1-issue1.pdf"
                  download="AAP-Volume-1-Issue-1.pdf"
                  className="download-button"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  Download PDF
                </a>
              </div>
            </div>
          </details>
        </div>
      </section>
    </div>
  )
}

export default Publications
