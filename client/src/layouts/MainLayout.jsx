import Navbar from "../components/navbar/Navbar";
import Footer from "../components/common/Footer";

function MainLayout({ children }) {
  return (
    <div>
      <Navbar />

      <main>{children}</main>

      <Footer />
    </div>
  );
}

export default MainLayout;