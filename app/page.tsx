import { Container } from "./components/Container";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";

const links = [
  {
    href: "https://github.com/cloudflare/vinext",
    label: "vinext",
  },
  {
    href: "https://developers.cloudflare.com/workers/",
    label: "Workers",
  },
];

export const revalidate = 300;

export default function Home() {
  return (
    <>
      <main className="min-h-screen w-full">
        <Container bgImage="/bg2.webp" alt="Background utama">
          <Navbar />
          <HeroSection />
          {/* <div className="h-screen bg-white rounded-t-xl z-10">

          </div> */}
        </Container>
      </main>
    </>
  );
}
