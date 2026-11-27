import { HomeDialogs } from "./home-dialogs";
import { AthletesSection } from "./sections/athletes";
import { ClosingSection } from "./sections/closing";
import { ExpertsSection } from "./sections/experts";
import { FeaturesSection } from "./sections/features";
import { FooterSection } from "./sections/footer";
import { GuaranteesSection } from "./sections/guarantees";
import { LifestyleSection } from "./sections/lifestyle";
import { NavigationSection } from "./sections/navigation";
import { NightSection } from "./sections/night";
import { OfferSection } from "./sections/offer";
import { PodSection } from "./sections/pod";
import { ResearchSection } from "./sections/research";
import { ReviewsSection } from "./sections/reviews";
import { SoloSection } from "./sections/solo";

export function ItalianHome() {
  return (
    <div className="eight-home">
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/eight-sleep/77884a8189c63c95-s-p-126bf413.woff2"
        crossOrigin="anonymous"
      />
      <link rel="stylesheet" href="/eight-sleep/reference.css" precedence="home" />
      <link rel="stylesheet" href="/eight-sleep/home.css" precedence="home" />
      <HomeDialogs>
        <NavigationSection />
        <main id="main" tabIndex={-1}>
          <OfferSection />
          <PodSection />
          <FeaturesSection />
          <LifestyleSection />
          <NightSection />
          <SoloSection />
          <ResearchSection />
          <ExpertsSection />
          <ReviewsSection />
          <AthletesSection />
          <ClosingSection />
          <GuaranteesSection />
        </main>
        <FooterSection />
      </HomeDialogs>
    </div>
  );
}
