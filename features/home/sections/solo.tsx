export function SoloSection() {
  return (
    <section className="bg-[#f7f7f7]" data-home-section="solo">
      <div className="mx-auto flex max-w-360 flex-col items-center gap-8 px-5 py-16 lg:gap-12 lg:px-16 lg:py-28">
        <div className="flex flex-col items-center gap-[30px]">
          <div className="flex flex-col items-center gap-[10px] text-center text-[#151514]">
            <h2 className="font-neue-montreal max-w-[545px] text-[32px] leading-[36px] font-medium tracking-[0.32px] text-balance lg:max-w-none lg:text-[44px] lg:leading-[48.4px] lg:tracking-[0.44px]">
              <span className="block">Misure Solo a partire da 2199 €</span>
            </h2>
            <p className="font-neue-montreal max-w-[450px] text-[16px] leading-[22px] font-normal tracking-[0.18px] text-pretty lg:text-[18px] lg:leading-[24px]">
              <span className="block">
                La stessa tecnologia del Pod 6, ora disponibile per EU Single o un lato di un EU Super King.
              </span>
            </p>
          </div>
          <a
            id="pod-6-home-new-solo-sizes-shop"
            className="Button_base__NYfuD Button_dark__hONrt"
            role="link"
            href="/it/pod"
            data-cta="home_solo_new-solo-sizes-shop"
          >
            <span style={{ opacity: 1 }} className="Button_button_span__owTS_">
              Accedi all'offerta
            </span>
          </a>
        </div>
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center">
          <div className="w-full sm:flex-1">
            <div className="">
              <div className="relative isolate aspect-[652/836] w-full overflow-hidden rounded-[16px] bg-black/[0.06]">
                <picture className={"absolute inset-0 -z-10 [&>img]:h-full [&>img]:w-full"}>
                  <source type="image/avif" srcSet="/eight-sleep/pod-6-hiw-solo-sizes-one-side-c05cedef.avif" />
                  <img
                    className="Img_img__1JKI7"
                    src="/eight-sleep/pod-6-hiw-solo-sizes-one-side-fd29e739.png"
                    alt="Una Pod Cover su un lato di un letto Queen"
                    loading="lazy"
                    style={{ objectFit: "cover" }}
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0)_58.449%,rgba(0,0,0,0.35)_100%),linear-gradient(46.54deg,rgba(0,0,0,0)_78.745%,rgba(0,0,0,0.35)_98.786%)]"
                />
                <div className="flex h-full flex-col justify-end p-6 lg:pt-8 lg:pr-8 lg:pb-[60px] lg:pl-[60px]">
                  <p className="font-neue-montreal max-w-[460px] text-[22px] leading-[26px] font-normal tracking-[0.22px] text-balance whitespace-pre-line text-white lg:text-[28px] lg:leading-[30.8px] lg:tracking-[0.28px]">
                    {"Ideale per una persona,\nsu un solo lato del letto"}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full sm:flex-1">
            <div className="relative isolate aspect-[652/836] w-full overflow-hidden rounded-[16px] bg-black/[0.06]">
              <picture className={"absolute inset-0 -z-10 [&>img]:h-full [&>img]:w-full"}>
                <source type="image/avif" srcSet="/eight-sleep/pod-6-home-new-solo-sizes-card-right-bd353319.avif" />
                <img
                  className="Img_img__1JKI7"
                  src="/eight-sleep/pod-6-home-new-solo-sizes-card-right-28c2b0bd.png"
                  alt="Una Pod Cover su un letto Twin in una camera piccola"
                  loading="lazy"
                  style={{ objectFit: "cover" }}
                />
              </picture>
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0)_58.449%,rgba(0,0,0,0.35)_100%),linear-gradient(46.54deg,rgba(0,0,0,0)_78.745%,rgba(0,0,0,0.35)_98.786%)]"
              />
              <div className="flex h-full flex-col justify-end p-6 lg:pt-8 lg:pr-8 lg:pb-[60px] lg:pl-[60px]">
                <p className="font-neue-montreal max-w-[460px] text-[22px] leading-[26px] font-normal tracking-[0.22px] text-balance whitespace-pre-line text-white lg:text-[28px] lg:leading-[30.8px] lg:tracking-[0.28px]">
                  Misura Single per camere piccole e ragazzi
                  <sup
                    className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
                    data-footnote-order="3"
                    data-footnote-symbol="‡"
                  >
                    ‡
                  </sup>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
