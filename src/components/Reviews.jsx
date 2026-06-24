"use client";

import { motion } from "framer-motion";
import styles from "./Reviews.module.css";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Dinesh Tyagi", date: "Feb 21, 2023", text: "fresh food, good quality, yummy food", rating: 5 },
  { name: "Deepika", date: "Feb 21, 2023", text: "fresh food, good quality, young crowd", rating: 5 },
  { name: "Aditya Pathak", date: "Feb 21, 2023", text: "fresh food, good quality, elaborate menu", rating: 5 },
  { name: "Yogita", date: "Feb 04, 2023", text: "fresh food, good quality", rating: 5 }
];

export default function Reviews() {
  return (
    <section className={`section ${styles.reviewsSection}`}>
      <div className="container">
        <h2 className="heading">What Our Customers Say</h2>
        <p className="subheading">Real reviews from Zomato Dining.</p>

        <div className={styles.reviewsGrid}>
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`glass-panel ${styles.reviewCard}`}
            >
              <Quote className={styles.quoteIcon} size={40} />
              <div className={styles.stars}>
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#ff9800" color="#ff9800" />
                ))}
              </div>
              <p className={styles.reviewText}>"{review.text}"</p>
              <div className={styles.reviewerInfo}>
                <div className={styles.avatar}>
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className={styles.name}>{review.name}</h4>
                  <p className={styles.date}>{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
