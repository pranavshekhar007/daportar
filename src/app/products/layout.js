import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import styles from "../styles/home.module.css";

export default function ProductsLayout({ children }) {
  return (
    <div className={styles.pageShell}>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
