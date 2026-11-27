export function ExpertsSection() {
  return (
    <section id="industry-leaders" className="bg-black" data-home-section="experts">
      <div className="relative px-5 py-16 lg:px-16 lg:py-28">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 mx-auto h-px w-[1091px] max-w-full bg-white/15" />
        <div className="max-w-360 mx-auto flex w-full flex-col items-center gap-12 lg:gap-[72px]">
          <header className="flex flex-col items-center text-center text-white">
            <h2 className="type_base Type_headline2__uHL7C" style={{ margin: 0 }}>
              <span className="block">Con il sostegno degli esperti del settore</span>
            </h2>
          </header>
          <ul className="grid w-full list-none grid-cols-1 gap-5 p-0 tablet:grid-cols-2 tablet:gap-8">
            <li className="group relative h-[426px] w-full overflow-hidden rounded-[12px] bg-[#F0F0F0] p-6 tablet:h-[560px]">
              <picture
                className={
                  "absolute inset-0 [&>img]:h-full [&>img]:w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                }
              >
                <source
                  media="(max-width: 599.98px)"
                  type="image/avif"
                  srcSet="/eight-sleep/homepage-industry-leaders-huberman-mobile-2bee099f.avif"
                />
                <source type="image/avif" srcSet="/eight-sleep/homepage-industry-leaders-huberman-d854a9bf.avif" />
                <img
                  className="Img_img__1JKI7"
                  src="/eight-sleep/homepage-industry-leaders-huberman-db5f921a.png"
                  alt="Andrew Huberman in un ritratto in studio in bianco e nero"
                  loading="lazy"
                  style={{ objectFit: "cover" }}
                />
              </picture>
              <div className="relative text-[#151514]">
                <h3 className="type_base Type_headline6__8g8gn font-bold text-balance" style={{ margin: 0 }}>
                  Andrew Huberman, Ph.D.
                </h3>
                <p className="type_base Type_body2__7cQr6 max-w-[268px] text-[14px] text-pretty" style={{ margin: 0 }}>
                  Neuroscienziato, professore a Stanford e conduttore di “Huberman Lab”, tra i podcast più ascoltati.
                </p>
              </div>
            </li>
            <li className="group relative h-[426px] w-full overflow-hidden rounded-[12px] bg-[#F0F0F0] p-6 tablet:h-[560px]">
              <picture
                className={
                  "absolute inset-0 [&>img]:h-full [&>img]:w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                }
              >
                <source
                  media="(max-width: 599.98px)"
                  type="image/avif"
                  srcSet="/eight-sleep/homepage-industry-leaders-walker-mobile-21b13046.avif"
                />
                <source type="image/avif" srcSet="/eight-sleep/homepage-industry-leaders-walker-8916b0ad.avif" />
                <img
                  className="Img_img__1JKI7"
                  src="/eight-sleep/homepage-industry-leaders-walker-0c8a2653.png"
                  alt="Matthew Walker in un ritratto in studio in bianco e nero"
                  loading="lazy"
                  style={{ objectFit: "cover" }}
                />
              </picture>
              <div className="relative text-[#151514]">
                <h3 className="type_base Type_headline6__8g8gn font-bold text-balance" style={{ margin: 0 }}>
                  Matthew Walker, Ph.D.
                </h3>
                <p className="type_base Type_body2__7cQr6 max-w-[268px] text-[14px] text-pretty" style={{ margin: 0 }}>
                  Neuroscienziato, professore alla UC Berkeley e autore di “Why We Sleep”, bestseller numero uno.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
