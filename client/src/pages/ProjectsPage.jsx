function ProjectsPage({
  form,
  joinForm,
  projects,
  filteredProjects,
  onFormChange,
  onJoinFormChange,
  onSubmit,
  onJoinSubmit
}) {
  return (
    <section className="grid">
      <form className="panel form" onSubmit={onSubmit}>
        <h2>Create Project</h2>
        <input
          required
          placeholder="Project name"
          value={form.name}
          onChange={(e) => onFormChange("name", e.target.value)}
        />
        <textarea
          required
          placeholder="Project description"
          value={form.description}
          onChange={(e) => onFormChange("description", e.target.value)}
        />
        <input
          placeholder="Tech stack (comma separated)"
          value={form.techStack}
          onChange={(e) => onFormChange("techStack", e.target.value)}
        />
        <input
          required
          placeholder="Owner name"
          value={form.owner}
          onChange={(e) => onFormChange("owner", e.target.value)}
        />
        <input
          placeholder="Initial collaborators (comma separated)"
          value={form.collaborators}
          onChange={(e) => onFormChange("collaborators", e.target.value)}
        />
        <select
          value={form.status}
          onChange={(e) => onFormChange("status", e.target.value)}
        >
          <option>Planning</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <button type="submit">Create Project</button>
      </form>

      <article className="panel">
        <h2>Join a Team</h2>
        <form className="form compact" onSubmit={onJoinSubmit}>
          <select
            required
            value={joinForm.projectId}
            onChange={(e) => onJoinFormChange("projectId", e.target.value)}
          >
            <option value="">Select a project</option>
            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Your name"
            value={joinForm.collaborator}
            onChange={(e) => onJoinFormChange("collaborator", e.target.value)}
          />
          <button type="submit">Join Project</button>
        </form>
        <div className="list">
          {filteredProjects.length === 0 && <p>No projects match this search.</p>}
          {filteredProjects.map((project) => (
            <div key={project._id} className="card">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <small>{project.status}</small>
              <p>
                <strong>Stack:</strong> {project.techStack.join(", ") || "N/A"}
              </p>
              <p>
                <strong>Team:</strong>{" "}
                {project.collaborators.join(", ") || "No collaborators yet"}
              </p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

export default ProjectsPage;
