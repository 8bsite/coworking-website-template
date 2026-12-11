import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Depths from '@/components/sections/Depths';
import Day from '@/components/sections/Day';
import Rooms from '@/components/sections/Rooms';
import Rules from '@/components/sections/Rules';
import Members from '@/components/sections/Members';
import Evenings from '@/components/sections/Evenings';
import Made from '@/components/sections/Made';
import Plans from '@/components/sections/Plans';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Depths />
        <Day />
        <Rooms />
        <Rules />
        <Members />
        <Evenings />
        <Made />
        <Plans />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
