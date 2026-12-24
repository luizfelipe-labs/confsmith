import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Resources from "@/components/Resources";

export default function Home() {
     return (
          <>
               <Nav />
               <main>
                    <Hero />
                    <About />
                    <Resources />
               </main>
               <Footer />
          </>
     );
}