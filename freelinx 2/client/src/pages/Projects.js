import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get('/api/projects');
      setProjects(res.data.projects);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="projects-page">
      <div className="container">
        <div className="page-header">
          <h1>Browse Projects</h1>
          <p>Find your next opportunity from thousands of available projects</p>
        </div>

        <div className="projects-grid">
          {projects.length === 0 ? (
            <div className="no-projects">
              <p>No projects available at the moment. Check back soon!</p>
            </div>
          ) : (
            projects.map(project => (
              <div key={project._id} className="project-card">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-skills">
                  {project.skillsRequired?.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <div className="project-budget">
                    ${project.budget?.min} - ${project.budget?.max}
                  </div>
                  <Link to={`/projects/${project._id}`}>
                    <button className="btn btn-primary">View Details</button>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;
