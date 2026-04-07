function DashboardPage({ feed, profilesCount, projectsCount, opportunitiesCount }) {
  return (
    <section className="grid">
      <article className="panel">
        <h2>Interactive Feed</h2>
        {feed.length === 0 && <p>No updates yet. Create your first post.</p>}
        {feed.map((item) => (
          <div
            key={`${item.type}-${item.title}-${item.createdAt}`}
            className="feed-item"
          >
            <span className={`badge ${item.type}`}>{item.type}</span>
            <h3>{item.title}</h3>
            <p>{item.subtitle}</p>
            <small>{item.meta}</small>
          </div>
        ))}
      </article>
      <article className="panel">
        <h2>Community Snapshot</h2>
        <ul className="stats">
          <li>
            <strong>{profilesCount}</strong> developer profiles
          </li>
          <li>
            <strong>{projectsCount}</strong> active projects
          </li>
          <li>
            <strong>{opportunitiesCount}</strong> open opportunities
          </li>
        </ul>
        <p>
          Use tabs to post opportunities, form teams, and keep your developer
          profile visible to collaborators.
        </p>
      </article>
    </section>
  );
}

export default DashboardPage;
