import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Layout from "@/components/ui/Layout";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-background">
      <Header />

      <Layout className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </Layout>

      <Footer />
    </main>
  );
}