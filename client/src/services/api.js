import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const fetchProfiles = async () => (await api.get("/profiles")).data;
export const createProfile = async (payload) =>
  (await api.post("/profiles", payload)).data;

export const fetchProjects = async () => (await api.get("/projects")).data;
export const createProject = async (payload) =>
  (await api.post("/projects", payload)).data;
export const addCollaboratorToProject = async (id, collaborator) =>
  (await api.put(`/projects/${id}/collaborators`, { collaborator })).data;

export const fetchOpportunities = async () =>
  (await api.get("/opportunities")).data;
export const createOpportunity = async (payload) =>
  (await api.post("/opportunities", payload)).data;

export const fetchFeed = async () => (await api.get("/feed")).data;
