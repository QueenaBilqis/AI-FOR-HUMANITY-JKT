import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import InclusiveSection from "@/components/home/InclusiveSection";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>AI for Humanity - Platform Edukasi AI Inklusif</title>
        <meta
          name="description"
          content="AI can solve human problems - Platform edukasi teknologi AI yang inklusif untuk tunarungu, ADHD, dan tunanetra. Mulai belajar coding gratis sekarang!"
        />
      </Helmet>
      <Layout>
        <HeroSection />
        <InclusiveSection />
      </Layout>
    </>
  );
};

export default Index;
