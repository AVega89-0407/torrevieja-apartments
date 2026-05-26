import PropertyCard from "../components/card/PropertyCard";
import Contact from "../components/contact/Contact";
import HeroImage from "../components/heroimage/HeroImage";
import Properties from "../components/properties/Properties";
import { properties } from "../data/properties";

Home.route = {
  path: "/",
  label: "Hem",
  index: 1 
};

export default function Home() {

  return (
    <>
      <HeroImage
        heading="Välkommen!"
        text="Handplockade lägenheter längs Costa del Sol, Barcelona och Valencia."
      />
      <h2>Populära boenden</h2>
      <Properties properties={properties} />
      <Contact />
    </>
  )
}
