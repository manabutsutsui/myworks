import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Works } from "@/components/sections/Works";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Works />
      <Contact />
    </main>
  );
}
