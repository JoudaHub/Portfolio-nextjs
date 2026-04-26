import styles from '../styles/Projects.module.css';
import ProjectCard from '../components/ProjectCard';

// ✅ SERVER SIDE RENDERING
export async function getServerSideProps() {
  const projects = [
    {
      id: 1,
      title: "Project 1",
      image: "/project1.png",
      description: "React application"
    },
    {
      id: 2,
      title: "Project 2",
      image: "/project2.png",
      description: "Next.js website"
    }
  ];

  return {
    props: { projects }
  };
}

export default function Projects({ projects }) {
  return (
    <div className={styles.container}>
      <h1>My Projects</h1>

      <div className={styles.grid}>
        {projects.map(p => (
          <ProjectCard
            key={p.id}
            title={p.title}
            image={p.image}
            description={p.description}
          />
        ))}
      </div>
    </div>
  );
}