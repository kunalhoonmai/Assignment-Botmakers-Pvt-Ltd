import { BrowserRouter } from "react-router-dom";
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CompetitionsSection from './components/CompetitionsSection'
import UserJourney from './components/UserJourney'
import WhatIsBotLeague from './components/WhatIsBotLeague'
import SportSection from './components/SportSection'
import LeagueAdvantage from './components/LeagueAdvantage'
import JoinEcosystem from './components/JoinEcosystem'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div id="home">
        <HeroSection />
      </div>
      <div id="events">
        <CompetitionsSection />
      </div>
      <div id="programs">
        <WhatIsBotLeague />
      </div>
      <UserJourney />
      <SportSection />
      <div id="ranks">
        <LeagueAdvantage />
      </div>
      <div id="community">
        <JoinEcosystem />
      </div>
    </BrowserRouter>
  );
}

export default App;