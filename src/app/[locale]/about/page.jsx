import AboutHeader from "../../../components/AboutHeader";
import AboutMain from "../../../components/AboutMain";
import Clients from '../../../components/Clients';
import Us from '../../../components/Us';


export default function AboutPage() {
  return (
    <div>


      {/* Reusable Components */}
      <AboutHeader />
      <AboutMain />
      <Clients/>
      <Us/>

    </div>
  );
}
