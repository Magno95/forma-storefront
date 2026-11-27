const partners = [
  {
    id: "aston-martin",
    alt: "Aston Martin Aramco Formula One Team",
    width: 221.893,
    height: 90.0,
  },
  {
    id: "dallas-cowboys",
    alt: "Dallas Cowboys",
    width: 53.0,
    height: 50.0,
    caption: ["Dallas", "Cowboys"],
  },
  {
    id: "seattle-seahawks",
    alt: "Seattle Seahawks",
    width: 148.65,
    height: 54.0,
  },
  {
    id: "uae-team-emirates",
    alt: "UAE Team Emirates XRG",
    width: 55.385,
    height: 67.5,
  },
  {
    id: "ironman",
    alt: "IRONMAN European Series",
    width: 145.387,
    height: 54.0,
  },
];

const athletes = [
  {
    name: "Charles Leclerc",
    role: "Pilota",
    quote:
      "“Mia moglie aveva sempre freddo, io ho sempre caldo. Ora possiamo dividere [la temperatura], ed è probabilmente la funzione migliore del mondo.”",
    quoteClassName: "m-0 w-[230px] font-bethany text-[14px] leading-normal tracking-[0.18px]",
    image: "homepage-top-performers-leclerc-e60acfb8.jpg",
    avif: "homepage-top-performers-leclerc-672af654.avif",
    alt: "Charles Leclerc alla scrivania, davanti a un portatile",
    position: "50% 50%",
  },
  {
    name: "Scott Sehnert",
    role: "Director of Sports Performance dei Dallas Cowboys",
    quote:
      "“Prima di pensare all’alimentazione, all’idratazione o a qualsiasi tipo di metodo di recupero, ci occupiamo del sonno.”",
    quoteClassName: "m-0 font-bethany text-[14px] leading-normal tracking-[0.18px] w-full",
    image: "homepage-top-performers-cowboys-87e397a3.jpg",
    avif: "homepage-top-performers-cowboys-bdcb38f9.avif",
    alt: "Giocatori dei Dallas Cowboys festeggiano nella end zone",
    position: "50% 50%",
  },
  {
    name: "Sam Ramsden",
    role: "Vice President of Health & Player Performance dei Seattle Seahawks",
    quote:
      "“Eight Sleep darà ai nostri giocatori strumenti personalizzati e basati sui dati per ottimizzare il sonno e costruire la prontezza di cui hanno bisogno per competere ai massimi livelli.”",
    quoteClassName: "m-0 font-bethany text-[14px] leading-normal tracking-[0.18px] w-full",
    image: "homepage-top-performers-seahawks-line-of-scrimmage-6d835d53.jpg",
    avif: "homepage-top-performers-seahawks-line-of-scrimmage-46c6c83e.avif",
    alt: "Giocatori dei Seattle Seahawks in cerchio, con i palloni alzati",
    position: "50% 50%",
  },
  {
    name: "Federico Chingotto",
    role: "Giocatore di padel professionista",
    quote:
      "“La qualità del sonno è la cosa più importante. Il sonno profondo, tutte le fasi: è quello che conta davvero.”",
    quoteClassName: "m-0 w-[230px] font-bethany text-[14px] leading-normal tracking-[0.18px]",
    image: "homepage-top-performers-chingotto-v4-ae18ed05.png",
    avif: "homepage-top-performers-chingotto-v4-d88a7bc8.avif",
    alt: "Federico Chingotto in campo, nel pieno di uno scambio",
    position: "50% 50%",
  },
  {
    name: "Fernando Alonso",
    role: "Pilota dell'Aston Martin Aramco Team",
    quote: "“Con il Pod di Eight Sleep mi sveglio riposato e pronto a spingere dal primo giro.”",
    quoteClassName: "m-0 w-[230px] font-bethany text-[14px] leading-normal tracking-[0.18px]",
    image: "homepage-top-performers-alonso-cb08d89c.jpg",
    avif: "homepage-top-performers-alonso-0f813d45.avif",
    alt: "Fernando Alonso con cappellino Aston Martin Aramco e divisa del team",
    position: "50% 50%",
  },
  {
    name: "UAE Team Emirates XRG",
    role: "Squadra ciclistica professionistica",
    quote:
      "“Per tutto questo Tour de France la squadra ha dormito in media dalle 9 alle 10 ore… a una temperatura migliore, più profondamente e con più costanza che mai.”",
    quoteClassName: "m-0 w-[230px] font-bethany text-[14px] leading-normal tracking-[0.18px]",
    image: "homepage-top-performers-uae-team-emirates-c6533e3a.jpg",
    avif: "homepage-top-performers-uae-team-emirates-2a5edf01.avif",
    alt: "I corridori dell'UAE Team Emirates XRG in fila indiana",
    position: "50% 50%",
  },
  {
    name: "Francesca Hayward",
    role: "Prima ballerina del Royal Ballet",
    quote: "“Il Pod di Eight Sleep è come avere un coach del recupero tutto tuo.”",
    quoteClassName: "m-0 w-[230px] font-bethany text-[14px] leading-normal tracking-[0.18px]",
    image: "homepage-top-performers-hayward-e0ac38d0.jpg",
    avif: "homepage-top-performers-hayward-eb81db22.avif",
    alt: "Francesca Hayward alla sbarra, in sala prove",
    position: "50% 50%",
  },
  {
    name: "Emily DiDonato",
    role: "Modella e imprenditrice",
    quote: "“In gravidanza cambia tantissimo e lo senti eccome. Ma con Eight Sleep lo vedi e lo segui nel tempo.”",
    quoteClassName: "m-0 w-[230px] font-bethany text-[14px] leading-normal tracking-[0.18px]",
    image: "homepage-top-performers-didonato-c306ca84.jpg",
    avif: "homepage-top-performers-didonato-4b549a38.avif",
    alt: "Emily DiDonato a casa",
    position: "50% 50%",
  },
];

export function AthletesSection() {
  return (
    <section id="top-performers" className="border-b border-white/12 bg-[#F0F0F0]" data-home-section="athletes">
      <div className="flex flex-col items-center gap-10 py-16 lg:py-28">
        <h2
          className="type_base Type_headline2__uHL7C max-w-[844px] text-balance whitespace-pre-line px-5 text-center text-[#151514]"
          style={{ margin: 0 }}
        >
          <span className="block">
            <span className="block">Scelto da chi punta in alto.</span>
            <span className="block">Premiato una volta dopo l'altra.</span>
          </span>
        </h2>
        <div
          className="scrollbar-hidden w-full overflow-x-auto overscroll-x-contain min-[1120px]:w-fit [mask-image:linear-gradient(to_right,transparent_0,#000_24px,#000_calc(100%-24px),transparent_100%)] min-[1120px]:[mask-image:none] xl:ltr:translate-x-[46px] xl:rtl:-translate-x-[46px]"
          style={{ overflowAnchor: "none" }}
        >
          <div>
            <div className="w-max will-change-transform">
              <div className="flex w-max flex-nowrap items-center">
                {[false, true].map((duplicate) =>
                  partners.map((partner) => (
                    <div
                      key={partner.id + (duplicate ? "-copy" : "")}
                      className={
                        duplicate ? "flex shrink-0 items-center min-[1120px]:hidden" : "flex shrink-0 items-center"
                      }
                      aria-hidden={duplicate || undefined}
                    >
                      <span
                        aria-hidden="true"
                        className="mx-10 h-[82.5px] w-px shrink-0 bg-black/12 lg:mx-14 min-[1120px]:hidden"
                      />
                      <div className="flex flex-col items-center gap-1.5">
                        <img
                          src={"/eight-sleep/partners/" + partner.id + ".svg"}
                          alt={partner.alt}
                          width={partner.width}
                          height={partner.height}
                          className="block shrink-0"
                          style={{ width: partner.width, height: partner.height }}
                          loading="lazy"
                        />
                        {partner.caption && (
                          <span
                            aria-hidden="true"
                            className="font-neue-montreal flex flex-col items-center text-[10px] leading-[11px] font-medium tracking-[0.02em] whitespace-nowrap text-black uppercase"
                          >
                            {partner.caption.map((line) => (
                              <span key={line}>{line}</span>
                            ))}
                          </span>
                        )}
                      </div>
                    </div>
                  )),
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col items-center gap-10">
          <div className="flex w-full justify-center overflow-x-clip">
            <div className="w-[1600px] shrink-0 [mask-image:linear-gradient(to_right,transparent_0,#000_96px,#000_calc(100%-96px),transparent_100%)]">
              <div
                className="scrollbar-hidden w-full overflow-x-auto overscroll-x-contain"
                style={{ overflowAnchor: "none" }}
              >
                <div>
                  <div className="w-max will-change-transform">
                    <div className="flex w-max flex-nowrap">
                      {[false, true].map((duplicate) =>
                        athletes.map((athlete) => (
                          <figure
                            className="relative m-0 mr-[15px] h-[466px] w-[309px] shrink-0 overflow-hidden rounded-[15.166px]"
                            key={athlete.name + (duplicate ? "-copy" : "")}
                            aria-hidden={duplicate || undefined}
                          >
                            <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
                              <source type="image/avif" srcSet={"/eight-sleep/" + athlete.avif} />
                              <img
                                className="Img_img__1JKI7"
                                src={"/eight-sleep/" + athlete.image}
                                alt={athlete.alt}
                                loading="lazy"
                                style={{ objectFit: "cover", objectPosition: athlete.position }}
                              />
                            </picture>
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-b from-transparent from-[48.699%] to-black to-[84.228%]"
                            />
                            <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 pb-[20px] pl-[20px] pr-[20px] text-white">
                              <blockquote className={athlete.quoteClassName}>{athlete.quote}</blockquote>
                              <div className="flex flex-col gap-2">
                                <p className="m-0 whitespace-nowrap text-[14px] font-medium leading-normal tracking-[0.36px]">
                                  {athlete.name}
                                </p>
                                <p className="m-0 text-[10px] leading-normal tracking-[0.36px]">{athlete.role}</p>
                              </div>
                            </figcaption>
                          </figure>
                        )),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
