import React from 'react';

const Skills = () => {
  const skills = ["React", "JavaScript", "Tailwind CSS", "Node.js", "Git"];
  return (
    <section className="my-12">
      <h2 className="text-3xl font-semibold text-blue-600 mb-4">Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map(skill => (
          <span key={skill} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
