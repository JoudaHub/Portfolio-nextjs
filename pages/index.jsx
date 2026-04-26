import styles from '../styles/Home.module.css';
import Image from 'next/image';

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div>
          <h1>Hello, I'm Jouda 👋</h1>
          <h2>Full Stack Developer</h2>
          <p>I build modern websites using React & Next.js.</p>
        </div>

        <Image
          src="/pro1.jpg"
          width={200}
          height={200}
          alt="Profile"
          className={styles.image}
        />
      </div>
    </div>
  );
}