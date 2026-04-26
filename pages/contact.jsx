import styles from '../styles/Contact.module.css';

export default function Contact() {
  return (
    <div className={styles.container}>
      <h1>Contact Me</h1>

      <form className={styles.form}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" required />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}