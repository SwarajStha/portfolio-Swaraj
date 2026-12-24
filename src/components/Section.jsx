const Section = ({ id, title, intro, children }) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="mx-auto w-full max-w-[1240px] px-4 py-16 sm:px-6 md:py-24 lg:px-8"
  >
    <div className="mb-12 text-center">
      <h2
        id={`${id}-heading`}
        className="inline-block border-b-4 border-cyan-400 pb-2 text-4xl font-bold uppercase text-white md:text-5xl"
      >
        {title}
      </h2>
      <p className="mx-auto mt-4 max-w-[40rem] text-gray-300 text-balance">{intro}</p>
    </div>
    {children}
  </section>
);

export default Section;
