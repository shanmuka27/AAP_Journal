import './Events.css'

const pastEvent = {
  title: 'Beyond the Degree: Paths Into Law',
  description: 'On October 20, 2026, AAP hosted a virtual panel with South Asian attorneys. They shared how they found their way into law, what it’s been like to navigate the profession and how their South Asian identities have shaped their experiences.',
  date: 'October 20, 2026',
  time: '6–7 p.m. ET',
  location: 'Virtual (Zoom)',
}

function Events() {
  return (
    <div className="events-page">
      <div className="page-header">
        <div className="container">
          <h1>Events</h1>
          <p>Join conversations at the intersection of law, science, and society</p>
        </div>
      </div>

      <section className="events-content">
        <div className="container">
          <h2>Past Events</h2>
          <article className="event-card">
            <span className="event-label">Past event</span>
            <h2>{pastEvent.title}</h2>
            <p>{pastEvent.description}</p>
            <p className="event-timing">
              Date: {pastEvent.date}<br />
              Time: {pastEvent.time}<br />
              Location: {pastEvent.location}
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Events
