import Image from "next/image";

const clients = [
  ["Staragri Seeds Pvt. Ltd.", "staragri.svg"],
  ["Patil Biotech Pvt. Ltd.", "patil.svg"],
  ["Siri Seeds India Pvt. Ltd.", "siri.png"],
  ["Rasi Seeds Pvt. Ltd.", "rasi.png"],
  ["Birla Opus", "birla-opus.svg"],
  ["Shri Bioseed Genetics", "bioseed.jpeg"],
];

export default function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title">
      <div className="wrap section">
        <h2 id="clients-title">Our Clients</h2>
        <ul>
          {clients.map(([name, logo]) => (
            <li key={name}>
              <Image src={`/clients/${logo}`} alt="" width={180} height={100} />
              <strong>{name}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
