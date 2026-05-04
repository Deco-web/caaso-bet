import { BetSlipProvider } from './context/BetSlipContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Events from './components/Events';
import LiveSection from './components/LiveSection';
import Ranking from './components/Ranking';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import BetSlip from './components/BetSlip';
import Toast from './components/Toast';

export default function App() {
  return (
    <BetSlipProvider>
      <Header />
      <main>
        <Hero />
        <Events />
        <LiveSection />
        <Ranking />
        <HowItWorks />
      </main>
      <Footer />
      <BetSlip />
      <Toast />
    </BetSlipProvider>
  );
}
