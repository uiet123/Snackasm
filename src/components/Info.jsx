"use client";

import { motion } from "framer-motion";
import styles from "./Info.module.css";
import { Utensils, Navigation, Phone, CheckCircle2 } from "lucide-react";

export default function Info() {
  const highlights = [
    "Home delivery",
    "Takeaway available",
    "Outdoor seating",
    "Vegetarian friendly"
  ];

  return (
    <section className={`section ${styles.infoSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
          className={styles.grid}
        >
          <motion.div className={`glass-panel ${styles.card}`}>
            <div className={styles.iconWrapper}>
              <Navigation size={32} />
            </div>
            <h3>Location</h3>
            <p>01, Ground Floor, Ansals Fortune Arcade, K Block, Sector 18, Noida</p>
          </motion.div>

          <motion.div className={`glass-panel ${styles.card}`}>
            <div className={styles.iconWrapper}>
              <Utensils size={32} />
            </div>
            <h3>Cuisines</h3>
            <p>Fast Food, Chinese, Street Food</p>
            <p className={styles.subtext}>Dinner • Lunch • Breakfast</p>
          </motion.div>

          <motion.div className={`glass-panel ${styles.card}`}>
            <div className={styles.iconWrapper}>
              <Phone size={32} />
            </div>
            <h3>Contact</h3>
            <p>+91 9911901909</p>
            <p className={styles.subtext}>Digital payments accepted</p>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className={`glass-panel ${styles.highlightsBox}`}
        >
          <h3 className={styles.highlightsTitle}>More Info</h3>
          <div className={styles.highlightsGrid}>
            {highlights.map((item, idx) => (
              <div key={idx} className={styles.highlightItem}>
                <div className={styles.checkIconWrapper}>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
