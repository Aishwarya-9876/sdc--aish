import { useEffect, useMemo, useState } from "react";
import "./App.css";
import {
  addCollaboratorToProject,
  createOpportunity,
  createProfile,
  createProject,
  fetchFeed,
  fetchOpportunities,
  fetchProfiles,
  fetchProjects
} from "./services/api";
import { splitTags } from "./utils/splitTags";
import AppHeader from "./components/AppHeader";
import TabNav from "./components/TabNav";
import DashboardPage from "./pages/DashboardPage";
import ProfilesPage from "./pages/ProfilesPage";
import ProjectsPage from "./pages/ProjectsPage";
import OpportunitiesPage from "./pages/OpportunitiesPage";

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [profiles, setProfiles] = useState([]);
  const [projects, setProjects] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [feed, setFeed] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Loading BuildSpace...");

  const [profileForm, setProfileForm] = useState({
    name: "",
    title: "",
    bio: "",
    skills: "",
    interests: "",
    projects: "",
    github: "",
    linkedin: ""
  });

  const [projectForm, setProjectForm] = useState({
    name: "",
    description: "",
    techStack: "",
    owner: "",
    collaborators: "",
    status: "Planning"
  });

  const [opportunityForm, setOpportunityForm] = useState({
    title: "",
    type: "Looking for teammates",
    description: "",
    requiredSkills: "",
    postedBy: ""
  });

  const [joinForm, setJoinForm] = useState({ projectId: "", collaborator: "" });

  const loadData = async () => {
    setStatus("Refreshing data...");
    try {
      const [profilesData, projectsData, opportunitiesData, feedData] =
        await Promise.all([
          fetchProfiles(),
          fetchProjects(),
          fetchOpportunities(),
          fetchFeed()
        ]);
      setProfiles(profilesData);
      setProjects(projectsData);
      setOpportunities(opportunitiesData);
      setFeed(feedData);
      setStatus("Everything is up to date.");
    } catch (error) {
      setStatus(error.response?.data?.message || "Could not connect to API.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const filteredProfiles = useMemo(() => {
    const q = search.toLowerCase();
    return profiles.filter(
      (profile) =>
        profile.name.toLowerCase().includes(q) ||
        profile.skills.join(" ").toLowerCase().includes(q) ||
        profile.interests.join(" ").toLowerCase().includes(q)
    );
  }, [profiles, search]);

  const filteredProjects = useMemo(() => {
    const q = search.toLowerCase();
    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(q) ||
        project.techStack.join(" ").toLowerCase().includes(q) ||
        project.owner.toLowerCase().includes(q)
    );
  }, [projects, search]);

  const filteredOpportunities = useMemo(() => {
    const q = search.toLowerCase();
    return opportunities.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.requiredSkills.join(" ").toLowerCase().includes(q)
    );
  }, [opportunities, search]);

  const filteredFeed = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return feed;

    return feed.filter((item) =>
      [item.title, item.subtitle, item.meta, item.type]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [feed, search]);

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    await createProfile({
      ...profileForm,
      skills: splitTags(profileForm.skills),
      interests: splitTags(profileForm.interests),
      projects: splitTags(profileForm.projects)
    });
    setProfileForm({
      name: "",
      title: "",
      bio: "",
      skills: "",
      interests: "",
      projects: "",
      github: "",
      linkedin: ""
    });
    loadData();
  };

  const handleProjectSubmit = async (event) => {
    event.preventDefault();
    await createProject({
      ...projectForm,
      techStack: splitTags(projectForm.techStack),
      collaborators: splitTags(projectForm.collaborators)
    });
    setProjectForm({
      name: "",
      description: "",
      techStack: "",
      owner: "",
      collaborators: "",
      status: "Planning"
    });
    loadData();
  };

  const handleOpportunitySubmit = async (event) => {
    event.preventDefault();
    await createOpportunity({
      ...opportunityForm,
      requiredSkills: splitTags(opportunityForm.requiredSkills)
    });
    setOpportunityForm({
      title: "",
      type: "Looking for teammates",
      description: "",
      requiredSkills: "",
      postedBy: ""
    });
    loadData();
  };

  const handleJoinProject = async (event) => {
    event.preventDefault();
    await addCollaboratorToProject(joinForm.projectId, joinForm.collaborator);
    setJoinForm({ projectId: "", collaborator: "" });
    loadData();
  };

  return (
    <div className="app-shell">
      <AppHeader
        search={search}
        onSearchChange={setSearch}
        onRefresh={loadData}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"))
        }
      />

      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

      <p className="status">{status}</p>

      {activeTab === "Dashboard" && (
        <DashboardPage
          feed={filteredFeed}
          profilesCount={profiles.length}
          projectsCount={projects.length}
          opportunitiesCount={opportunities.length}
        />
      )}

      {activeTab === "Profiles" && (
        <ProfilesPage
          form={profileForm}
          onFormChange={(key, value) =>
            setProfileForm((prev) => ({ ...prev, [key]: value }))
          }
          onSubmit={handleProfileSubmit}
          profiles={filteredProfiles}
        />
      )}

      {activeTab === "Projects" && (
        <ProjectsPage
          form={projectForm}
          joinForm={joinForm}
          projects={projects}
          filteredProjects={filteredProjects}
          onFormChange={(key, value) =>
            setProjectForm((prev) => ({ ...prev, [key]: value }))
          }
          onJoinFormChange={(key, value) =>
            setJoinForm((prev) => ({ ...prev, [key]: value }))
          }
          onSubmit={handleProjectSubmit}
          onJoinSubmit={handleJoinProject}
        />
      )}

      {activeTab === "Opportunities" && (
        <OpportunitiesPage
          form={opportunityForm}
          opportunities={filteredOpportunities}
          onFormChange={(key, value) =>
            setOpportunityForm((prev) => ({ ...prev, [key]: value }))
          }
          onSubmit={handleOpportunitySubmit}
        />
      )}
    </div>
  );
}

export default App;
