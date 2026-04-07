function ProfilesPage({ form, onFormChange, onSubmit, profiles }) {
  return (
    <section className="grid">
      <form className="panel form" onSubmit={onSubmit}>
        <h2>Create Developer Profile</h2>
        <input
          required
          placeholder="Name"
          value={form.name}
          onChange={(e) => onFormChange("name", e.target.value)}
        />
        <input
          placeholder="Title (e.g. MERN Developer)"
          value={form.title}
          onChange={(e) => onFormChange("title", e.target.value)}
        />
        <textarea
          placeholder="Short bio"
          value={form.bio}
          onChange={(e) => onFormChange("bio", e.target.value)}
        />
        <input
          placeholder="Skills (comma separated)"
          value={form.skills}
          onChange={(e) => onFormChange("skills", e.target.value)}
        />
        <input
          placeholder="Interests (comma separated)"
          value={form.interests}
          onChange={(e) => onFormChange("interests", e.target.value)}
        />
        <input
          placeholder="Projects (comma separated)"
          value={form.projects}
          onChange={(e) => onFormChange("projects", e.target.value)}
        />
        <input
          placeholder="GitHub URL"
          value={form.github}
          onChange={(e) => onFormChange("github", e.target.value)}
        />
        <input
          placeholder="LinkedIn URL"
          value={form.linkedin}
          onChange={(e) => onFormChange("linkedin", e.target.value)}
        />
        <button type="submit">Save Profile</button>
      </form>
      <article className="panel list">
        <h2>Developer Directory</h2>
        {profiles.length === 0 && <p>No profiles match this search.</p>}
        {profiles.map((profile) => (
          <div key={profile._id} className="card">
            <h3>{profile.name}</h3>
            <p>{profile.title}</p>
            <small>{profile.bio}</small>
            <p>
              <strong>Skills:</strong> {profile.skills.join(", ") || "N/A"}
            </p>
          </div>
        ))}
      </article>
    </section>
  );
}

export default ProfilesPage;
