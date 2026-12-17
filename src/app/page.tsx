import { AppScreens } from "@/components/site/app-screens";
import { Benefits } from "@/components/site/benefits";
import { Download } from "@/components/site/download";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { Stats } from "@/components/site/stats";
import { StyleTrail } from "@/components/site/style-trail";
import { StylesGallery } from "@/components/site/styles-gallery";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Benefits />
        <AppScreens />
        <HowItWorks />
        <Faq />
        <StylesGallery />
        <StyleTrail />
        <Download />
      </main>
      <Footer />
    </>
  );
}
