function AppHeader({
  search,
  onSearchChange,
  onRefresh,
  theme,
  onToggleTheme
}) {
  return (
    <header className="top-bar">
      <div>
        <h1>BuildSpace</h1>
        <p>One place for student dev profiles, projects, and opportunities.</p>
      </div>
      <div className="search-wrap">
        <button className="theme-toggle" onClick={onToggleTheme}>
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by skill, project, role..."
        />
        <button onClick={onRefresh}>Refresh</button>
      </div>
    </header>
  );
}

export default AppHeader;
