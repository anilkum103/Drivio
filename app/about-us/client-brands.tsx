import Image from "next/image";
import "./client-brands.css";

const clients = [
  { name: "Amazon", extension: "webp" },
  { name: "Razorpay", extension: "webp" },
  { name: "Storylane", extension: "webp" },
  { name: "Zamp", extension: "svg" },
  { name: "ClearlyRated", extension: "svg" },
  { name: "Roommaster", extension: "svg" },
  { name: "Factors.ai", extension: "svg" },
  { name: "Z47", extension: "webp" },
  { name: "WizCommerce", extension: "svg" },
];

export default function ClientBrands() {
  return (
    <section className="about-client-brands" aria-labelledby="about-client-brands-title">
      <div className="about-client-brands-inner">
        <h2 id="about-client-brands-title">We&apos;ve transformed 100+ global B2B brands</h2>
        <ul className="about-client-logo-grid" aria-label="Our clients">
          {clients.map((client, index) => (
            <li key={client.name}>
              <Image src={`/assets/about/clients/client-${index}.${client.extension}`} alt={client.name} width={180} height={54} />
            </li>
          ))}
        </ul>
        <dl className="about-client-metrics">
          <div><dt>Websites launched</dt><dd><strong>144</strong>+</dd></div>
          <div><dt>Average launch time</dt><dd><strong>10</strong> weeks</dd></div>
          <div><dt>Uplift in conversions</dt><dd>Avg. <strong>50</strong>%</dd></div>
        </dl>
      </div>
    </section>
  );
}
