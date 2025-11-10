import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './CreateProject.css';

const CreateProject = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    skillsRequired: [],
    budgetMin: '',
    budgetMax: '',
    budgetType: 'fixed',
    duration: '',
    experienceLevel: 'intermediate'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const skillOptions = ['JavaScript', 'React', 'Node.js', 'Python', 'UI/UX Design', 'Graphic Design', 'Content Writing'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skillsRequired: prev.skillsRequired.includes(skill)
        ? prev.skillsRequired.filter(s => s !== skill)
        : [...prev.skillsRequired, skill]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const projectData = {
        ...formData,
        budget: {
          min: parseFloat(formData.budgetMin),
          max: parseFloat(formData.budgetMax)
        }
      };

      await axios.post('/api/projects', projectData);
      toast.success('Project created successfully!');
      navigate('/projects');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-project-page">
      <div className="container">
        <h1>Post a New Project</h1>
        <p className="page-subtitle">Find the perfect freelancer for your project</p>

        <form onSubmit={handleSubmit} className="project-form">
          <div className="form-group">
            <label>Project Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Build a React Website"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your project in detail..."
              rows="6"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option>Web Development</option>
                <option>Mobile Development</option>
                <option>Graphic Design</option>
                <option>Content Writing</option>
                <option>Digital Marketing</option>
              </select>
            </div>

            <div className="form-group">
              <label>Experience Level</label>
              <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange}>
                <option value="entry">Entry Level</option>
                <option value="intermediate">Intermediate</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Required Skills</label>
            <div className="skills-grid">
              {skillOptions.map(skill => (
                <button
                  key={skill}
                  type="button"
                  className={`skill-tag ${formData.skillsRequired.includes(skill) ? 'selected' : ''}`}
                  onClick={() => handleSkillToggle(skill)}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Min Budget ($)</label>
              <input
                type="number"
                name="budgetMin"
                value={formData.budgetMin}
                onChange={handleChange}
                placeholder="500"
                required
              />
            </div>

            <div className="form-group">
              <label>Max Budget ($)</label>
              <input
                type="number"
                name="budgetMax"
                value={formData.budgetMax}
                onChange={handleChange}
                placeholder="2000"
                required
              />
            </div>

            <div className="form-group">
              <label>Budget Type</label>
              <select name="budgetType" value={formData.budgetType} onChange={handleChange}>
                <option value="fixed">Fixed Price</option>
                <option value="hourly">Hourly Rate</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Project Duration</label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 2-4 weeks"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating Project...' : 'Post Project'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProject;
