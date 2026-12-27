import Footer from "../components/Footer";
import Header from "../components/Header";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

export const metadata = {
  title: "Gaytri Logistics | Carrying & Forwarding in Hisar, Haryana",
  description:
    "Gaytri Logistics is a carrying and forwarding agency in Hisar, Haryana, managing stock and recurring dealer orders for businesses across India.",
  icons: { icon: "/logo.jpeg" },
};

export default function Layout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body id="top">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
