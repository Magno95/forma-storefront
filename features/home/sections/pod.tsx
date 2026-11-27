"use client";

import { useState } from "react";
import { DeferredVideo } from "../deferred-video";

export function PodSection() {
  const [expanded, setExpanded] = useState<number | null>(0);

  function toggle(card: number) {
    setExpanded((current) => (current === card ? null : card));
  }

  return (
    <section id="whats-the-pod" className="bg-[#F7F7F7]" data-home-section="pod">
      <div className="flex flex-col items-center gap-12 px-5 py-16 lg:px-16 lg:py-[120px]">
        <div className="max-w-360 mx-auto w-full">
          <h2
            className="type_base Type_headline2__uHL7C text-center font-medium tracking-[0.56px] text-black"
            style={{ margin: 0 }}
          >
            <span className="block">Cos'è il Pod?</span>
          </h2>
        </div>
        <div className="max-w-360 mx-auto w-full">
          <div className="w-full lg:hidden">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <div className="relative w-full overflow-hidden rounded-[16px] aspect-[4/3]">
                  <picture className="block absolute inset-0 h-full w-full object-cover">
                    <source
                      media="(max-width: 599px)"
                      type="image/avif"
                      srcSet="/eight-sleep/pod6-bed-explosion-two-zones-1x1-792b35c9_poster-827bd2ba.avif"
                    />
                    <source
                      media="(min-width: 600px) and (max-width: 1023px)"
                      type="image/avif"
                      srcSet="/eight-sleep/pod6-bed-explosion-two-zones-1x1-33b1f350_poster-6cad61f0.avif"
                    />
                    <source
                      media="(min-width: 1024px)"
                      type="image/avif"
                      srcSet="/eight-sleep/pod6-bed-explosion-two-zones-1x1-e6b134c9_poster-4cb6512d.avif"
                    />
                    <img
                      src="/eight-sleep/pod6-bed-explosion-two-zones-1x1-e6b134c9_poster-a9221542.jpg"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full"
                      style={{ objectFit: "cover" }}
                    />
                  </picture>
                  <DeferredVideo
                    playsInline
                    disablePictureInPicture
                    disableRemotePlayback
                    preload="none"
                    loop
                    muted
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectFit: "cover" }}
                    src="/eight-sleep/pod6-bed-explosion-two-zones-1x1-e6b134c9_h264.mp4"
                    control={{
                      className:
                        "absolute right-3 bottom-3 flex size-11 cursor-pointer items-center justify-center rounded-full transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 text-white/35 hover:text-white/80 focus-visible:outline-white/60 z-30",
                      cta: "home_pod_cover_video",
                      icon: <PlayIcon />,
                    }}
                  />
                  <span className="absolute top-4 left-4 z-10 rounded-full px-3 py-1 backdrop-blur-[8px] bg-white/20">
                    <p
                      className="type_base Type_body3__BNVxg leading-none font-medium text-white"
                      style={{ margin: 0 }}
                    >
                      Cover
                    </p>
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <h3
                    className="type_base Type_headline5__do08K text-primary-text text-pretty font-medium! tracking-[0.22px]"
                    style={{ margin: 0 }}
                  >
                    Una Cover intelligente per il materasso
                  </h3>
                  <p
                    className="type_base Type_body1__rMtpF text-secondary-text font-normal tracking-[0.18px]"
                    style={{ margin: "0 auto", maxWidth: "402px" }}
                  >
                    Raffredda, riscalda e monitora sonno e salute su entrambi i lati.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="relative w-full overflow-hidden rounded-[16px] aspect-[4/3]">
                  <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
                    <source
                      media="(max-width: 639px)"
                      type="image/avif"
                      srcSet="/eight-sleep/ce2eb41e030a7c5e-f5b50a99.avif"
                    />
                    <source
                      media="(min-width: 640px)"
                      type="image/avif"
                      srcSet="/eight-sleep/ce2eb41e030a7c5e-b1694f84.avif"
                    />
                    <source type="image/avif" srcSet="/eight-sleep/ce2eb41e030a7c5e-b1694f84.avif" />
                    <img
                      className="Img_img__1JKI7"
                      src="/eight-sleep/ce2eb41e030a7c5e-e3870ea5.png"
                      alt="Il Pod Hub a terra accanto al letto"
                      loading="lazy"
                      style={{ objectFit: "cover" }}
                    />
                  </picture>
                  <span className="absolute top-4 left-4 z-10 rounded-full px-3 py-1 backdrop-blur-[8px] bg-white/20">
                    <p
                      className="type_base Type_body3__BNVxg leading-none font-medium text-white"
                      style={{ margin: 0 }}
                    >
                      Hub
                    </p>
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <h3
                    className="type_base Type_headline5__do08K text-primary-text text-pretty font-medium! tracking-[0.22px]"
                    style={{ margin: 0 }}
                  >
                    Tutto parte da un piccolo Hub
                  </h3>
                  <p
                    className="type_base Type_body1__rMtpF text-secondary-text font-normal tracking-[0.18px]"
                    style={{ margin: "0 auto", maxWidth: "402px" }}
                  >
                    Sta sotto quasi tutti i letti e adatta la temperatura per tutta la notte.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="relative w-full overflow-hidden rounded-[16px] aspect-[4/3]">
                  <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
                    <source
                      media="(max-width: 639px)"
                      type="image/avif"
                      srcSet="/eight-sleep/ed60688fef192ab4-4fd701e9.avif"
                    />
                    <source
                      media="(min-width: 640px)"
                      type="image/avif"
                      srcSet="/eight-sleep/ed60688fef192ab4-27957c68.avif"
                    />
                    <source type="image/avif" srcSet="/eight-sleep/ed60688fef192ab4-27957c68.avif" />
                    <img
                      className="Img_img__1JKI7"
                      src="/eight-sleep/ed60688fef192ab4-9afb090f.jpg"
                      alt="L'app di Eight Sleep su uno smartphone"
                      loading="lazy"
                      style={{ objectFit: "cover" }}
                    />
                  </picture>
                  <span className="absolute top-4 left-4 z-10 rounded-full px-3 py-1 backdrop-blur-[8px] bg-white/20">
                    <p
                      className="type_base Type_body3__BNVxg leading-none font-medium text-white"
                      style={{ margin: 0 }}
                    >
                      App
                    </p>
                  </span>
                  <div
                    aria-hidden="true"
                    style={{ width: "39.320%", aspectRatio: "2416 / 2005", borderRadius: "5.71% / 6.88%" }}
                    className="pointer-events-none overflow-hidden absolute bottom-4 right-4 backdrop-blur-[12px]"
                  >
                    <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
                      <img
                        className="Img_img__1JKI7"
                        src="/eight-sleep/homepage-whats-the-pod-app-overlay-v2-c126287b.png"
                        alt=""
                        loading="lazy"
                        style={{ objectFit: "cover" }}
                      />
                    </picture>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <h3
                    className="type_base Type_headline5__do08K text-primary-text text-pretty font-medium! tracking-[0.22px]"
                    style={{ margin: 0 }}
                  >
                    Tutto su misura, dall'app
                  </h3>
                  <p
                    className="type_base Type_body1__rMtpF text-secondary-text font-normal tracking-[0.18px]"
                    style={{ margin: "0 auto", maxWidth: "402px" }}
                  >
                    Imposta temperatura e sveglia e ricevi ogni giorno approfondimenti su sonno e salute.
                    <sup
                      className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
                      data-footnote-order="0"
                      data-footnote-symbol="◊"
                    >
                      ◊
                    </sup>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="@container hidden w-full lg:block">
            <div style={{ height: "454px", gap: "16px" }} className="flex w-full flex-row items-stretch">
              <div
                className="group relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[24px] p-8"
                style={{ flexBasis: 0, flexGrow: expanded === 0 ? 648 : 316 }}
                data-pod-card="0"
              >
                <picture className="block absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]">
                  <source
                    media="(max-width: 599px)"
                    type="image/avif"
                    srcSet="/eight-sleep/pod6-bed-explosion-two-zones-1x1-792b35c9_poster-827bd2ba.avif"
                  />
                  <source
                    media="(min-width: 600px) and (max-width: 1023px)"
                    type="image/avif"
                    srcSet="/eight-sleep/pod6-bed-explosion-two-zones-1x1-33b1f350_poster-6cad61f0.avif"
                  />
                  <source
                    media="(min-width: 1024px)"
                    type="image/avif"
                    srcSet="/eight-sleep/pod6-bed-explosion-two-zones-1x1-e6b134c9_poster-4cb6512d.avif"
                  />
                  <img
                    src="/eight-sleep/pod6-bed-explosion-two-zones-1x1-e6b134c9_poster-a9221542.jpg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full"
                    style={{ objectFit: "cover" }}
                  />
                </picture>
                <DeferredVideo
                  playsInline
                  disablePictureInPicture
                  disableRemotePlayback
                  preload="none"
                  muted
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  style={{ objectFit: "cover" }}
                  src="/eight-sleep/pod6-bed-explosion-two-zones-1x1-e6b134c9_h264.mp4"
                  control={{
                    className:
                      "absolute right-3 bottom-3 flex size-11 cursor-pointer items-center justify-center rounded-full transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 text-white/35 hover:text-white/80 focus-visible:outline-white/60 z-30",
                    cta: "home_pod_cover_video",
                    icon: <PlayIcon />,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-b from-transparent from-[48.7%] to-black/30 to-[84.2%]"
                />
                <span className="absolute top-4 left-4 rounded-full px-3 py-1 backdrop-blur-[8px] bg-white/20">
                  <p className="type_base Type_body3__BNVxg leading-none font-medium text-white" style={{ margin: 0 }}>
                    Cover
                  </p>
                </span>
                <div className="relative flex flex-col text-white">
                  <h3
                    className="type_base Type_headline5__do08K text-pretty font-medium! tracking-[0.22px]"
                    style={{ margin: 0, width: "calc((100cqw - 224px) * 0.50625)" }}
                  >
                    Una Cover intelligente per il materasso
                  </h3>
                  <div
                    className="grid transition-[grid-template-rows] ease-in-out grid-rows-[1fr]"
                    style={{ transitionDuration: "600ms", gridTemplateRows: expanded === 0 ? "1fr" : "0fr" }}
                    aria-hidden={expanded !== 0}
                    id="pod-details-cover"
                    inert={expanded !== 0}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="type_base Type_body1__rMtpF pt-2 font-normal tracking-[0.18px]"
                        style={{
                          margin: 0,
                          maxWidth: "402px",
                          width: "min(402px, calc(calc((100cqw - 224px) * 0.50625) - 36px))",
                        }}
                      >
                        <span style={{ position: "relative", opacity: 1, top: "0px" }}>
                          Raffredda, riscalda e monitora sonno e salute su entrambi i lati.
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  className="pod-toggle"
                  type="button"
                  aria-label="Dettagli Cover"
                  aria-expanded={expanded === 0}
                  data-cta="home_pod_cover_details"
                  aria-controls="pod-details-cover"
                  onClick={() => toggle(0)}
                >
                  +
                </button>
              </div>
              <div
                className="group relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[24px] p-8"
                style={{ flexBasis: 0, flexGrow: expanded === 1 ? 648 : 316 }}
                data-pod-card="1"
              >
                <picture
                  className={
                    "absolute inset-0 [&>img]:h-full [&>img]:w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  }
                >
                  <source type="image/avif" srcSet="/eight-sleep/ce2eb41e030a7c5e-d701346d.avif" />
                  <img
                    className="Img_img__1JKI7 transition-[object-position] ease-in-out duration-[600ms]"
                    src="/eight-sleep/ce2eb41e030a7c5e-5df446e8.png"
                    alt="Il Pod Hub a terra accanto al letto"
                    loading="lazy"
                    style={{ objectFit: "cover" }}
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-b from-transparent from-[48.7%] to-black/30 to-[84.2%]"
                />
                <span className="absolute top-4 left-4 rounded-full px-3 py-1 backdrop-blur-[8px] bg-white/20">
                  <p className="type_base Type_body3__BNVxg leading-none font-medium text-white" style={{ margin: 0 }}>
                    Hub
                  </p>
                </span>
                <div className="relative flex flex-col text-white">
                  <h3
                    className="type_base Type_headline5__do08K text-pretty font-medium! tracking-[0.22px]"
                    style={{ margin: 0, width: "calc((100cqw - 224px) * 0.24688)" }}
                  >
                    Tutto parte da un piccolo Hub
                  </h3>
                  <div
                    className="grid transition-[grid-template-rows] ease-in-out grid-rows-[0fr]"
                    style={{ transitionDuration: "600ms", gridTemplateRows: expanded === 1 ? "1fr" : "0fr" }}
                    aria-hidden={expanded !== 1}
                    inert={expanded !== 1}
                    id="pod-details-hub"
                  >
                    <div className="overflow-hidden">
                      <p
                        className="type_base Type_body1__rMtpF pt-2 font-normal tracking-[0.18px]"
                        style={{ margin: 0, maxWidth: "402px", width: "min(402px, calc((100cqw - 224px) * 0.50625))" }}
                      >
                        <span style={{ position: "relative", opacity: 0, top: "18px" }}>
                          Sta sotto quasi tutti i letti e adatta la temperatura per tutta la notte.
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  className="pod-toggle"
                  type="button"
                  aria-label="Dettagli Hub"
                  aria-expanded={expanded === 1}
                  data-cta="home_pod_hub_details"
                  aria-controls="pod-details-hub"
                  onClick={() => toggle(1)}
                >
                  +
                </button>
              </div>
              <div
                className="group relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[24px] p-8"
                style={{ flexBasis: 0, flexGrow: expanded === 2 ? 648 : 316 }}
                data-pod-card="2"
              >
                <picture
                  className={
                    "absolute inset-0 [&>img]:h-full [&>img]:w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                  }
                >
                  <source type="image/avif" srcSet="/eight-sleep/ed60688fef192ab4-9b354ca3.avif" />
                  <img
                    className="Img_img__1JKI7 transition-[object-position] ease-in-out duration-[600ms]"
                    src="/eight-sleep/ed60688fef192ab4-34520c89.jpg"
                    alt="L'app di Eight Sleep su uno smartphone"
                    loading="lazy"
                    style={{ objectFit: "cover" }}
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-b from-transparent from-[48.7%] to-black/30 to-[84.2%]"
                />
                <span className="absolute top-4 left-4 rounded-full px-3 py-1 backdrop-blur-[8px] bg-white/20">
                  <p className="type_base Type_body3__BNVxg leading-none font-medium text-white" style={{ margin: 0 }}>
                    App
                  </p>
                </span>
                <div
                  aria-hidden="true"
                  style={{
                    width: "150px",
                    aspectRatio: "2416 / 2005",
                    borderRadius: "5.71% / 6.88%",
                    top: "60.6%",
                    right: "17px",
                    opacity: 1,
                    transitionDuration: "600ms",
                  }}
                  className="pointer-events-none overflow-hidden absolute z-10 transition-[width,top,bottom,opacity] ease-in-out -translate-y-1/2 backdrop-blur-[12px]"
                >
                  <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
                    <img
                      className="Img_img__1JKI7"
                      src="/eight-sleep/homepage-whats-the-pod-app-overlay-v2-c126287b.png"
                      alt=""
                      loading="lazy"
                      style={{ objectFit: "cover" }}
                    />
                  </picture>
                </div>
                <div className="relative flex flex-col text-white">
                  <h3
                    className="type_base Type_headline5__do08K text-pretty font-medium! tracking-[0.22px]"
                    style={{ margin: 0, width: "calc((100cqw - 224px) * 0.24688)" }}
                  >
                    Tutto su misura, dall'app
                  </h3>
                  <div
                    className="grid transition-[grid-template-rows] ease-in-out grid-rows-[0fr]"
                    style={{ transitionDuration: "600ms", gridTemplateRows: expanded === 2 ? "1fr" : "0fr" }}
                    aria-hidden={expanded !== 2}
                    inert={expanded !== 2}
                    id="pod-details-app"
                  >
                    <div className="overflow-hidden">
                      <p
                        className="type_base Type_body1__rMtpF pt-2 font-normal tracking-[0.18px]"
                        style={{ margin: 0, maxWidth: "402px", width: "min(402px, calc((100cqw - 224px) * 0.50625))" }}
                      >
                        <span style={{ position: "relative", opacity: 0, top: "18px" }}>
                          Imposta temperatura e sveglia e ricevi ogni giorno approfondimenti su sonno e salute.
                        </span>
                        <span style={{ position: "relative", opacity: 0, top: "18px" }}>
                          <sup
                            className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
                            data-footnote-order="0"
                            data-footnote-symbol="◊"
                          >
                            ◊
                          </sup>
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  className="pod-toggle"
                  type="button"
                  aria-label="Dettagli App"
                  aria-expanded={expanded === 2}
                  data-cta="home_pod_app_details"
                  aria-controls="pod-details-app"
                  onClick={() => toggle(2)}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
        <a
          id="whats-the-pod-see-how-it-works"
          className="Button_base__NYfuD Button_dark__hONrt !h-[52px] !min-w-max !px-8 !py-0"
          role="link"
          href="https://www.eightsleep.com/it/pod-cover/"
          data-cta="home_pod_whats-the-pod-see-how-it-works"
        >
          <span style={{ opacity: 1 }} className="Button_button_span__owTS_">
            Guarda come funziona
          </span>
        </a>
      </div>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg
      width={26}
      height={26}
      viewBox="0 0 256 256"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48.24-94.78-64-40A8,8,0,0,0,100,88v80a8,8,0,0,0,12.24,6.78l64-40a8,8,0,0,0,0-13.56ZM116,153.57V102.43L156.91,128Z" />
    </svg>
  );
}
