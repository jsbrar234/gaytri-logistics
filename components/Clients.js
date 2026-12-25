import { Wheat, Layers, Sun, Mountain, Leaf, Hexagon } from "lucide-react";

const sampleClients = [
  ["Grainora", "Foods", Wheat, "#a7510a"],
  ["Stackwell", "Packaging", Layers, "#0259aa"],
  ["Solvani", "Energy", Sun, "#b94b17"],
  ["Peakford", "Industries", Mountain, "#324e78"],
  ["Leafmere", "Agro", Leaf, "#14705a"],
  ["Hexridge", "Polymers", Hexagon, "#564a90"],
];

export default function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title">
      <div className="wrap section">
        <h2 id="clients-title">Our Clients</h2>
        <p>Sample logos for preview only. All client names are fictional.</p>
        <ul>
          {sampleClients.map(([name, division, Icon, color]) => (
            <li key={name}>
              <Icon aria-hidden="true" color={color} size={44} />
              <strong>{name} <span>{division}</span></strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
