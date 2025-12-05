import Features from './components/Features';
import Hero from './components/Hero';
import SurahList from './components/SurahList';

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Features />
        <SurahList />
      </main>
    </>
  );
}
