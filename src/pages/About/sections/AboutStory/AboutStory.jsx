import HomeAbout from "../../../Home/sections/About/About.jsx";
import HomeStats from "../../../Home/sections/Statistics/Statistics.jsx";
import "./AboutStory.css";

export default function AboutStory() {
  return (
    <div className="about-story">
      <HomeAbout />
      <HomeStats />
    </div>
  );
}
