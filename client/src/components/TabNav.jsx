const tabs = ["Dashboard", "Profiles", "Projects", "Opportunities"];

function TabNav({ activeTab, onTabChange }) {
  return (
    <nav className="tab-nav">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "active" : ""}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
}

export default TabNav;
