import { FaExternalLinkAlt } from "react-icons/fa";
import Section from "./Section";

const photographyData = [
  {
    id: "scopio",
    title: "Scop.io",
    image: "/images/Scopio.webp",
    imageAlt: "My Scop.io profile, with a grid of photos",
    description: "A curated collection of my professional event and portrait photography found on Scop.io.",
    link: "https://artist.scop.io/swaraj-shrestha-34f22243",
    linkLabel: "View on Scop.io",
  },
  {
    id: "wix",
    title: "Photography Website",
    image: "/images/WIX.webp",
    imageAlt: "Home page of my photography site, with a black and white close-up of an elephant",
    description: "My personal photography site featuring landscapes and creative projects hosted on Wix.",
    link: "https://swarajshrestha.wixsite.com/swarajphotography",
    linkLabel: "View photography site",
  },
];

const PhotoCard = ({ data }) => (
  <div className="group mx-auto flex w-full max-w-lg flex-col rounded-lg border border-slate-700 bg-gray-900/70 p-6 shadow-xl shadow-gray-900 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] md:max-w-none">
    <h3 className="font-mono text-xl font-bold text-white transition-colors group-hover:text-cyan-400">{data.title}</h3>
    <p className="mb-6 mt-2 text-gray-300">{data.description}</p>
    <img
      loading="lazy"
      decoding="async"
      src={data.image}
      alt={data.imageAlt}
      className="mt-auto aspect-[4/5] w-full rounded border border-gray-700 object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
    />
    <a
      href={data.link}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex min-h-[44px] items-center gap-2 self-center rounded border border-cyan-400 px-6 py-2 font-bold text-cyan-400 transition-colors duration-300 hover:bg-cyan-400 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
    >
      {data.linkLabel}
      <FaExternalLinkAlt size={12} aria-hidden="true" />
    </a>
  </div>
);

const Photography = () => {
  return (
    <Section
      id="photography"
      title="Photography"
      intro="Event, portrait and landscape photography, hosted on two other sites."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        {photographyData.map((data) => (
          <PhotoCard key={data.id} data={data} />
        ))}
      </div>
    </Section>
  );
};

export default Photography;
