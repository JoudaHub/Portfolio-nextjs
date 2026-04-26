import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

export default function ProjectCard({ title, image, description }) {
  return (
    <div className={styles.card}>
      <Image src={image} width={300} height={200} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}