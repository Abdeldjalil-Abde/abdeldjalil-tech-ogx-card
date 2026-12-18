import { siteConfig } from "./config/site";
import { getItems } from "./lib/links";
import Hero from "./components/Hero";
import LinksSection from "./components/LinksSection";
import QRSection from "./components/QRSection";
import Footer from "./components/Footer";

export default function App() {
  const items = getItems(siteConfig);
  return (
    <>
      <Hero config={siteConfig} />
      <main>
        <LinksSection items={items} />
        <QRSection config={siteConfig} />
      </main>
      <Footer config={siteConfig} items={items} />
    </>
  );
}
