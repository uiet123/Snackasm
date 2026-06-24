"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Menu.module.css";

const menuData = {
  "Breakfast": [
    { name: "Corn N Cheese Maggie", desc: "A delightful mix of sweet corn and gooey cheese with classic Maggie." },
    { name: "Egg Maggie", desc: "Dried noodles boiled and mixed with fried chopped onion, garlic, capsicum, carrot, and egg." },
    { name: "Special Paneer Poha", desc: "Classic poha topped with savory paneer chunks." },
    { name: "Bread Omelette", desc: "Bread with eggs mixed with chopped onion, tomatoes, carrot, beans, green coriander leaves." },
    { name: "Cheese Omelette", desc: "Eggs mixed with cheese and Indian mixed masala and fried on pan." },
    { name: "Chicken Keema Parantha", desc: "Flatbread made with filling of chicken keema and Indian spices." },
    { name: "Paneer Parantha", desc: "Flatbread made with filling of paneer bhurji and Indian spices." }
  ],
  "Chinese": [
    { name: "Chilly Chicken", desc: "A popular and spicy Indian Chinese dish made by stir frying chicken." },
    { name: "Chilly Paneer", desc: "A popular and spicy Indian dish made by stir frying cubed paneer cheese." },
    { name: "Honey Chilli Potato", desc: "A sweet and spicy dish made by stir frying diced potatoes." },
    { name: "Veg Manchurian", desc: "A popular Indian Chinese dish made by deep frying small balls." }
  ],
  "Burgers & Sandwiches": [
    { name: "Chicken Patty Burger", desc: "A juicy and flavorful burger made with a crispy chicken patty.", image: "/images/burger.png" },
    { name: "Double Chicken Patty Burger", desc: "Double the chicken, double the taste.", image: "/images/burger.png" },
    { name: "Paneer Patty Burger", desc: "A vegetarian burger made with a crispy and flavorful paneer patty." },
    { name: "Cheese N Corn Sandwich", desc: "Grilled to perfection with oozing cheese and sweet corn." },
    { name: "Vegetable Cheese Sandwich", desc: "Fresh vegetables grilled with melted cheese." }
  ],
  "Pasta & Noodles": [
    { name: "Veg Red Sauce Pasta", desc: "Classic pasta dish made with penne pasta, cooked in a flavorful tomato sauce.", image: "/images/pasta.png" },
    { name: "Chicken White Sauce Pasta", desc: "Creamy and rich pasta loaded with tender chicken pieces." },
    { name: "Chicken Hakka Noodles", desc: "Spicy and savory noodles tossed with veggies and chicken.", image: "/images/noodles.png" },
    { name: "Veg Singapori Noodles", desc: "Flavorful noodles with a hint of sweetness and spice." },
    { name: "Peri Peri French Fries", desc: "Golden crispy fries sprinkled with zesty peri peri seasoning." }
  ],
  "Drinks": [
    { name: "Classic Cold Coffee", desc: "Cold coffee refers to a type of coffee beverage that is served chilled." },
    { name: "Hazelnut Cold Coffee", desc: "Chilled coffee infused with rich hazelnut flavor." },
    { name: "Green Apple Mojito", desc: "The green apple mojito is a refreshing and fruity twist." },
    { name: "Passion Fruit Mojito", desc: "A refreshing and tropical twist on the classic." },
    { name: "Chocolate Shake", desc: "Thick chocolate shake topped with whipped cream.", image: "/images/shake.png" },
    { name: "Oreo Shake", desc: "Creamy shake blended with crunchy Oreo cookies." }
  ]
};

export default function Menu() {
  const categories = Object.keys(menuData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="menu" className={`section ${styles.menuSection}`}>
      <div className="container">
        <h2 className="heading">Explore Our Menu</h2>
        <p className="subheading">Fresh ingredients, amazing flavors.</p>

        <div className={styles.tabsContainer}>
          <div className={styles.tabs}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.tab} ${activeCategory === cat ? styles.activeTab : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className={styles.menuGrid}>
          <AnimatePresence mode="popLayout">
            {menuData[activeCategory].map((item, idx) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`glass-panel ${styles.menuItem}`}
              >
                {item.image && (
                  <div className={styles.imageWrapper}>
                    <img src={item.image} alt={item.name} className={styles.itemImage} />
                  </div>
                )}
                <div className={styles.itemContent}>
                  <div className={styles.itemHeader}>
                    <h4>{item.name}</h4>
                  </div>
                  <p className={styles.itemDesc}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
