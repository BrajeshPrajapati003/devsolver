// import Navbar from "../../components/layout/Navbar/Navbar";
import Hero from "../../components/Home/Hero/Hero";
import Features from "../../components/Home/Features/Features";
import HowItWorks from "../../components/Home/HowItWorks/HowItWorks";
import Stats from "../../components/Home/Stats/Stats";
import CTA from "../../components/Home/CTA/CTA";
// import Footer from "../../components/layout/Footer/Footer";
import MainLayout from "../../components/layout/MainLayout/MainLayout";
import LatestBlogs from "../../features/blogs/components/LatestBlogs/LatestBlogs";

const Home = () => {
  return (
    <>
      <MainLayout>
      <Hero />
      <LatestBlogs />
      <Features />
      <HowItWorks />
      <Stats />
      <CTA />
      </ MainLayout>
    </>
  );
};

export default Home;