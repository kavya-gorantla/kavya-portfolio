import { useState, useEffect } from 'react';

const FALLBACK_PROFILE = {
  login: "kavya-gorantla",
  name: "Gorantla Kavya Sree",
  bio: "Computer Science Engineering Graduate | Data Analyst | Python Developer | AI/ML Enthusiast",
  public_repos: 12,
  followers: 15,
  following: 18,
  html_url: "https://github.com/kavya-gorantla",
  avatar_url: "https://avatars.githubusercontent.com/u/100000000?v=4" // standard fallback
};

const FALLBACK_REPOS = [
  {
    id: 1,
    name: "blockchain-federated-learning-fraud",
    description: "Secure and Scalable Blockchain-Enabled Federated Learning Framework for Detection of Fraudulent Activities in Cryptocurrency Transactions",
    html_url: "https://github.com/kavya-gorantla/blockchain-federated-learning-fraud",
    language: "Python",
    stargazers_count: 3,
    forks_count: 1,
    updated_at: "2026-05-15"
  },
  {
    id: 2,
    name: "online-parking-reservation",
    description: "An online vehicle parking slot checking and reservation management system built using Python and SQL backend.",
    html_url: "https://github.com/kavya-gorantla/online-parking-reservation",
    language: "Python",
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2026-04-20"
  },
  {
    id: 3,
    name: "ecommerce-sql-powerbi",
    description: "Detailed sales performance and customer behaviour dashboards modeled on SQL-cleaned datasets and visualized in Power BI.",
    html_url: "https://github.com/kavya-gorantla/ecommerce-sql-powerbi",
    language: "PowerBI",
    stargazers_count: 4,
    forks_count: 2,
    updated_at: "2026-05-02"
  },
  {
    id: 4,
    name: "machine-learning-projects",
    description: "Repository containing diverse predictive modeling scripts, feature engineering workflows, and regression models from Google AI-ML internship.",
    html_url: "https://github.com/kavya-gorantla/machine-learning-projects",
    language: "Jupyter Notebook",
    stargazers_count: 5,
    forks_count: 1,
    updated_at: "2026-03-10"
  }
];

export const useGitHub = (username) => {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;

    const fetchGitHubData = async () => {
      setLoading(true);
      try {
        // Fetch profile
        const profileRes = await fetch(`https://api.github.com/users/${username}`);
        if (!profileRes.ok) throw new Error('Failed to fetch profile');
        const profileData = await profileRes.json();

        // Fetch repos
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (!reposRes.ok) throw new Error('Failed to fetch repositories');
        const reposData = await reposRes.json();

        setProfile(profileData);
        // filter forks if necessary, or just pick top ones
        setRepos(reposData.slice(0, 4));
        setError(null);
      } catch (err) {
        console.warn("GitHub API fetch failed or rate-limited. Falling back to cached profile data.", err.message);
        setProfile(FALLBACK_PROFILE);
        setRepos(FALLBACK_REPOS);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [username]);

  return { profile, repos, loading, error };
};
