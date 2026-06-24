"use client";

import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import { MapPin, Clock, IndianRupee, Star, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackground}>
        <div className={styles.glowBlob1}></div>
        <div className={styles.glowBlob2}></div>
      </div>
      
      <div className={`container ${styles.content}`}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={styles.textContent}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={styles.badge}
          >
            <span className={styles.pulse}></span>
            Now Open for Delivery & Takeaway
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={styles.title}
          >
            Taste the <span className={styles.highlight}>Extraordinary</span><br/> at Snackasm.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className={styles.subtitle}
          >
            Premium Fast Food, Authentic Chinese, and Street Food cravings satisfied under one roof in Noida.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className={styles.statsContainer}
          >
            <div className={styles.statBox}>
              <div className={styles.statIcon}><Star fill="#ff9800" color="#ff9800"/></div>
              <div>
                <h4>3.9</h4>
                <p>Dining</p>
              </div>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statBox}>
              <div className={styles.statIcon}><Star fill="#ff9800" color="#ff9800"/></div>
              <div>
                <h4>4.0</h4>
                <p>Delivery</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className={styles.actions}
          >
            <button className="btn-primary" onClick={() => {
              document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
            }}>
              Explore Menu <ArrowRight size={20} />
            </button>
            <div className={styles.quickInfo}>
              <span><Clock size={16} /> 9 AM - 11 PM</span>
              <span className={styles.dot}>•</span>
              <span><IndianRupee size={16} /> 200 for two</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50, rotate: 5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ delay: 0.4, duration: 1, type: "spring" }}
          className={styles.imageContent}
        >
          <div className={styles.imageWrapper}>
            <img src="/images/burger.png" alt="Delicious Burger" className={styles.heroImage} />
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className={styles.floatingCard1}
            >
              <img src="/images/pasta.png" alt="Pasta" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className={styles.floatingCard2}
            >
              <img src="/images/noodles.png" alt="Noodles" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
