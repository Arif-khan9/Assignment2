import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import KeyFeatures from "./components/KeyFeatures"
import GlimpseOfExcellence from "./components/GlimpseOfExcellence"
import ProgramsSection from "./components/ProgramsSection"
import  LaunchingSection from "./components/LaunchingSection"
import  MeetProfessionals from "./components/MeetProfessionals"
import  FacilitiesSection from "./components/FacilitiesSection"
import FacilitiesRowTwo from "./components/FacilitiesRowTwo"
import CoachesEventsSection from "./components/CoachesEventsSection"
import Footer from "./components/Footer"

export default function Home() {
  return (
  <>
      <Navbar />
      <Hero />
      <About />
      <KeyFeatures/>
      <GlimpseOfExcellence/>
      <ProgramsSection/>
      <LaunchingSection/>
      <MeetProfessionals/>
      <FacilitiesSection/>
      <FacilitiesRowTwo/>
      <CoachesEventsSection/>
      <Footer/>
      </>

  );
}