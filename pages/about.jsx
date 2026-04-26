import styles from '../styles/About.module.css';

export default function About() {
  return (
    <div className={styles.container}>
      <h1>About Me</h1>

      <p>I am a passionate developer specializing in React and Next.js.</p>

      <h2>Skills</h2>
      <ul>
        <li>JavaScript</li>
        <li>React</li>
        <li>Next.js</li>
      </ul>

      <h2>Experience</h2>
      <p>I have built multiple web applications and freelance projects.</p>
    </div>
  );
}