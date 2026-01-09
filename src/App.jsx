import Header from './components/Header';
import Hero from './components/Hero';
import Tabs from './components/Tabs';
import InterfaceDemo from './components/InterfaceDemo';
import './App.css'; // Optional local styles

import FeatureSection from './components/FeatureSection';
import IntegrationsSection from './components/IntegrationsSection';
import TestUIsSection from './components/TestUIsSection';
import DocumentationSection from './components/DocumentationSection';
import ShowcaseSection from './components/ShowcaseSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <div className="background-glow"></div>
      <Header />
      <main>
        <Hero />
        <Tabs />
        <InterfaceDemo />
        <FeatureSection />
        <IntegrationsSection />
        <TestUIsSection />
        <DocumentationSection />
        <ShowcaseSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
