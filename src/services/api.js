const API_URL = "http://localhost:3001";

export const fetchAbout = async () => {
  const res = await fetch(`${API_URL}/about`);
  return res.json();
};

export const fetchSkills = async () => {
  const res = await fetch(`${API_URL}/skills`);
  return res.json();
};

export const fetchProjects = async () => {
  const res = await fetch(`${API_URL}/projects`);
  return res.json();
};

export const fetchMenu = async () => {
  const res = await fetch(`${API_URL}/menu`);
  return res.json();
};

export const fetchProfile = async () => {
  const res = await fetch(`${API_URL}/profile`);
  return res.json();
};
