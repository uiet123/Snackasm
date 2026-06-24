import styles from "./Footer.module.css";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <h2>Snackasm</h2>
          <p>The Unique Cafe</p>
          <div className={styles.socials}>
            <a href="#" className={styles.socialIcon}>IG</a>
            <a href="#" className={styles.socialIcon}>FB</a>
            <a href="#" className={styles.socialIcon}>TW</a>
          </div>
        </div>

        <div className={styles.contact}>
          <h3>Contact Us</h3>
          <div className={styles.contactItem}>
            <Phone size={18} className={styles.icon} />
            <span>+91 9911901909</span>
          </div>
          <div className={styles.contactItem}>
            <MapPin size={18} className={styles.icon} />
            <span>01, Ground Floor, Ansals Fortune Arcade, K Block, Sector 18, Noida</span>
          </div>
          <div className={styles.contactItem}>
            <Mail size={18} className={styles.icon} />
            <span>hello@snackasm.cafe</span>
          </div>
        </div>

        <div className={styles.hours}>
          <h3>Opening Hours</h3>
          <p>Monday - Sunday</p>
          <p className={styles.time}>9:00 AM - 11:00 PM</p>
        </div>
      </div>
      
      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Snackasm The Unique Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
