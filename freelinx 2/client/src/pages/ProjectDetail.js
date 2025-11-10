import React from 'react';
import { useParams } from 'react-router-dom';

const ProjectDetail = () => {
  const { id } = useParams();

  return (
    <div className="container" style={{ padding: '3rem 0' }}>
      <h1>Project Details</h1>
      <p>Project ID: {id}</p>
      <p>Detailed project view coming soon...</p>
    </div>
  );
};

export default ProjectDetail;
