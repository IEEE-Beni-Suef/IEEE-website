import type { MetaArgs } from "react-router";

import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "~/constants/site";
import HeroSection from "../components/home/HeroSection";
import WhoWeAreSection from "../components/WhoWeAre/WhoWeAreSection";
import OurJourneySection from "../components/OurJourney/OurJourneySection";
import AchievementsSection from "../components/Achievements/AchievementsSection";
import AmbassadorsSection from "../components/Ambassadors/AmbassadorsSection";
import Events from "../components/home/Events";
import OurCommunitySection from "../components/OurCommunity/OurCommunitySection";
import Commitees from "../routes/commitees";
import WebsiteTeamSection from "../components/WebsiteTeam/WebsiteTeamSection";
import HighBoardSection from "../components/home/HighBoardSection";
import Sponsers from "./sponsors";
import Footer from "../components/home/Footer";

const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export function meta({}: MetaArgs) {
  return [
    { title: SITE_NAME },
    { name: "description", content: SITE_DESCRIPTION },
    { property: "og:title", content: SITE_NAME },
    { property: "og:description", content: SITE_DESCRIPTION },
    { property: "og:image", content: OG_IMAGE },
    { name: "twitter:title", content: SITE_NAME },
    { name: "twitter:description", content: SITE_DESCRIPTION },
    { name: "twitter:image", content: OG_IMAGE },
  ];
}

export default function Home() {
  return (
    <>
      <HeroSection />

      <WhoWeAreSection />

      <OurJourneySection />

      <AchievementsSection />

      <AmbassadorsSection />

      <Events />

      <OurCommunitySection />

      <Commitees />

      <WebsiteTeamSection />

      <HighBoardSection />

      <Sponsers />

      <Footer />
    </>
  );
}
