function OpportunitiesPage({ form, opportunities, onFormChange, onSubmit }) {
  return (
    <section className="grid">
      <form className="panel form" onSubmit={onSubmit}>
        <h2>Post Opportunity</h2>
        <input
          required
          placeholder="Opportunity title"
          value={form.title}
          onChange={(e) => onFormChange("title", e.target.value)}
        />
        <select value={form.type} onChange={(e) => onFormChange("type", e.target.value)}>
          <option>Looking for teammates</option>
          <option>Hiring for project roles</option>
          <option>Hackathon team openings</option>
        </select>
        <textarea
          required
          placeholder="Details"
          value={form.description}
          onChange={(e) => onFormChange("description", e.target.value)}
        />
        <input
          placeholder="Required skills (comma separated)"
          value={form.requiredSkills}
          onChange={(e) => onFormChange("requiredSkills", e.target.value)}
        />
        <input
          required
          placeholder="Posted by"
          value={form.postedBy}
          onChange={(e) => onFormChange("postedBy", e.target.value)}
        />
        <button type="submit">Publish Opportunity</button>
      </form>
      <article className="panel list">
        <h2>Opportunity Board</h2>
        {opportunities.length === 0 && <p>No opportunities match this search.</p>}
        {opportunities.map((opportunity) => (
          <div key={opportunity._id} className="card">
            <h3>{opportunity.title}</h3>
            <p>{opportunity.type}</p>
            <small>{opportunity.description}</small>
            <p>
              <strong>Skills:</strong>{" "}
              {opportunity.requiredSkills.join(", ") || "N/A"}
            </p>
            <p>
              <strong>Posted by:</strong> {opportunity.postedBy}
            </p>
          </div>
        ))}
      </article>
    </section>
  );
}

export default OpportunitiesPage;
