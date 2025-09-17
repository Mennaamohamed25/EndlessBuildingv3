import Hero from '../../components/Hero';
import OurComoany from '../../components/OurCompany.jsx';
import Services from '../../components/ServicesWeHave.jsx';
import ShowCases from '../../components/ShowCases';
import Accordion from '../../components/Accordion.jsx';
import OurBlog from '../../components/OurBlog.jsx';
import Clients from '../../components/Clients.jsx';
import Us from '../../components/Us.jsx';

export default function Home() {
  return (
    <>
   <main><Hero/></main>
   <section><OurComoany/></section>
   <section><Services/></section>
   <ShowCases/>
   <section><Accordion/></section>
   <section><OurBlog/></section>
   <section><Clients/></section>
    <section><Us/></section>
   </>
  );
}
