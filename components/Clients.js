import Image from "next/image";

const clients = [
  ["Rasi Seeds Pvt. Ltd.", "rasi.png"],
  ["Birla Opus", "birla-opus.svg"],
  ["Staragri Seeds Pvt. Ltd.", "staragri.svg"],
  ["Patil Biotech Pvt. Ltd.", "patil.svg"],
  ["Siri Seeds India Pvt. Ltd.", "siri-hd.webp"],
  ["Shri Bioseed Genetics", "bioseed.jpeg"],
  ["BASF India Ltd.", "basf.svg"],
  ["Hemani Industries Ltd.", "hemani.png"],
  ["Innofert Agri Solutions LLP", "innofert.jpg"],
  ["Arqivo Crop Solution Pvt. Ltd.", "arqivo.avif"],
  ["Swana Agro India Ltd.", "swana.webp"],
  ["Plantix Agritech India Pvt. Ltd.", "plantix.svg"],
  ["Chemley Agritech Pvt. Ltd.", "chemley.svg"],
];

export default function Clients({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="clients" aria-labelledby="clients-title">
      <div className="wrap section">
        <Heading id="clients-title">Our Clients</Heading>
        <ul>
          {clients.map(([name, logo]) => (
            <li key={name}>
              <span className="client-logo">
                <Image src={`/clients/${logo}`} alt="" width={180} height={100} />
              </span>
              <strong>{name}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
