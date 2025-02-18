import Footer from "../layouts/public/Footer";
import Header from "../layouts/public/Header";

export default function Layout({ children }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
