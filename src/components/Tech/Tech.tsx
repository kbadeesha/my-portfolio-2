import { TechData } from './TechData';

const Tech = () => {
  return (
    <div className="tech-container">
      {TechData.map((tech) => (
        <div key={tech.name} className="tech-item">
          <a href={tech.url} target="_blank" rel="noopener noreferrer">
            {tech.logo ? (
              <img
                src={tech.logo}
                alt={`${tech.name} logo`}
              />
            ) : (
              <span className="tech-monogram" aria-hidden="true">
                {tech.name
                  .split(/[\s/]+/)
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 3)}
              </span>
            )}
          </a>
          <p>{tech.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Tech;
