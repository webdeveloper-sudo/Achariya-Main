import AchariyaSchoolsAndColleges from "@/components/AchariyaSchoolsAndColleges";
import FiveArts from "@/components/FiveArtElements";
import ChiefMentorMessage from "@/components/home/ChiefMentorMessage";
import AchievementsAndAwards from "@/components/home/AchievementsAndAwards";
import Faq from "@/components/home/Faq";
import Hero from "@/components/home/Hero";
import OurInfrastructrue from "@/components/home/OurInfrastructrue";
import SelectSchool from "@/components/home/SelectSchool";
import WondersOfTheWorld from "@/components/home/WondersOfTheWorld";
import VideoPlayer from "@/components/ui/VideoPlayer";
import Contact from "@/components/contact/Contact";
import CoreValuesAndStandpoints from "@/components/home/Standpoints";
import StandpointsWheel from "@/components/home/Standpoints";
import CoreValuesSection from "@/components/home/CoreValues";
import VisionMission from "@/components/home/VisionMission";
import OurPartners from "@/components/home/OurPartners";
import OurChampions from "@/components/home/OurChampions";
import DayAndBoardingSchools from "@/components/home/DayAndBoardingSchools";
import CBSEachievers from "@/components/home/CBSEachievers";
import Laboratories from "@/components/home/Laboratories";
import Infrastructure from "@/components/beyond-academics/Infrastructure";



export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero Image Slider */}
      <Hero
        title="ACHARIYA World Class Education"
        subtitle="Admissions open for the academic year 2026-27. Empowering Minds... Enriching Lives."
        btnText="Find Campuses"
        btnLink="#find-campuses"
      />

      {/* Select Campuses Selector Row */}
      <div id="find-campuses">
        <SelectSchool />
      </div>
  <section>
        <CBSEachievers />
      </section>
   

      {/* Day & Boarding Schools Section */}
      <section>
        <DayAndBoardingSchools />
      </section>

         {/* Achariya Schools And Colleges Section */}
      <section>
        <AchariyaSchoolsAndColleges />
      </section>

      {/*Campus Section */}
      <section>
        {/* <VideoPlayer 
          videoSrc="https://player.cloudinary.com/embed/?cloud_name=dn743e2bt&public_id=WEBSITE_FINAL_29-1-2025_kjaax0" 
          controls={false}
        
        /> */}

        <Infrastructure />
        <OurInfrastructrue />
      </section>

      {/* Laboratories Section */}
      <section>
        <Laboratories />
      </section>

      <section>
        <ChiefMentorMessage />
      </section>

      {/*Wonders Of The World Section */}
      <section>
        <WondersOfTheWorld />
      </section>
      <section>
        <AchievementsAndAwards />
      </section>
    
      <section>
        <StandpointsWheel/> 
      </section>
      <section>
        <CoreValuesSection/> 
      </section>
      <section>
        <VisionMission />
      </section>
      <section>
        <OurPartners />
      </section>
      <section>
        <OurChampions />
      </section>
      <section>
        <Faq />
      </section>
      {/* Contact + Map + Enquiry Form Section */}
      <section>
        <Contact />
      </section>

      {/* Five Arts Section */}
      <section>
        <FiveArts />
      </section>
    </main>
  );
}
