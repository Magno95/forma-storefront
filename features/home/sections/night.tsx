"use client";

import type { CSSProperties } from "react";
import { useRailSelection } from "../rail-selection";

const momentCtas = [
  "home_night_bedtime",
  "home_night_deep_sleep",
  "home_night_snoring",
  "home_night_wake_up",
  "home_night_report",
];

export function NightSection() {
  const { rail, track, selected, select, onScroll } = useRailSelection("center");

  return (
    <section id="night-on-the-pod" className="relative overflow-x-clip" data-home-section="night">
      <div
        aria-hidden="true"
        className="absolute inset-0 isolate overflow-hidden transition-colors"
        style={{ backgroundColor: "#031938", transitionDuration: "495ms" }}
      >
        <div className="relative h-full w-full">
          <img
            src="/eight-sleep/sky-background-night-92150633.jpg"
            sizes="100vw"
            alt=""
            className="object-cover transition-opacity w-full h-full opacity-100"
            style={{ transitionProperty: "opacity", transitionDuration: "0ms" }}
            loading="lazy"
          />
        </div>
      </div>
      <div
        className="relative py-16 transition-colors lg:py-28 text-[#F0F0F0]"
        style={{ transitionDuration: "100ms", transitionDelay: "198ms" }}
      >
        <div className="max-w-360 mx-auto w-full">
          <div className="mx-auto flex max-w-[658px] px-5 lg:hidden">
            <div className="grid w-full lg:hidden" aria-live="polite">
              <div
                aria-hidden={selected !== 0}
                className="col-start-1 row-start-1 flex flex-col items-center gap-7 text-center transition-[opacity,translate] duration-[220ms] translate-x-0 opacity-100 delay-[200ms] ease-out"
                inert={selected !== 0}
                style={{ opacity: selected === 0 ? 1 : 0 }}
              >
                <h2 className="type_base Type_headline2__uHL7C text-balance" style={{ margin: 0 }}>
                  <span className="block">Una notte sul Pod, su misura per te</span>
                </h2>
                <p className="type_base Type_body1__rMtpF max-w-[450px] text-pretty" style={{ margin: 0 }}>
                  <span className="block">
                    Il Pod tiene conto del tuo profilo, delle tue preferenze e delle app di salute collegate, e inizia a
                    raffreddare o riscaldare il tuo lato del letto un’ora prima dell’orario in cui vai a dormire.
                    <sup
                      className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
                      data-footnote-order="1"
                      data-footnote-symbol="⧫⧫"
                    >
                      ⧫⧫
                    </sup>
                  </span>
                </p>
              </div>
              <div
                aria-hidden={selected !== 1}
                className="col-start-1 row-start-1 flex flex-col items-center gap-7 text-center transition-[opacity,translate] duration-[220ms] translate-x-0 opacity-100 delay-[200ms] ease-out"
                inert={selected !== 1}
                style={{ opacity: selected === 1 ? 1 : 0 }}
              >
                <p className="type_base Type_headline2__uHL7C text-balance" style={{ margin: 0 }}>
                  Sonno profondo, letto più fresco
                </p>
                <p className="type_base Type_body1__rMtpF max-w-[450px] text-pretty" style={{ margin: 0 }}>
                  Il Pod segue le tue fasi del sonno e l'ambiente intorno a te, e si regola per darti più sonno profondo
                  e più recupero.
                </p>
              </div>
              <div
                aria-hidden={selected !== 2}
                className="col-start-1 row-start-1 flex flex-col items-center gap-7 text-center transition-[opacity,translate] duration-[220ms] translate-x-0 opacity-100 delay-[200ms] ease-out"
                inert={selected !== 2}
                style={{ opacity: selected === 2 ? 1 : 0 }}
              >
                <p className="type_base Type_headline2__uHL7C text-balance" style={{ margin: 0 }}>
                  Russare: rilevato. Problema: risolto.
                </p>
                <p className="type_base Type_body1__rMtpF max-w-[450px] text-pretty" style={{ margin: 0 }}>
                  Il Pod riconosce il russare del tuo partner. Con la Base, solleva il letto per liberare le vie
                  respiratorie. E voi due continuate a dormire.
                </p>
              </div>
              <div
                aria-hidden={selected !== 3}
                className="col-start-1 row-start-1 flex flex-col items-center gap-7 text-center transition-[opacity,translate] duration-[220ms] translate-x-0 opacity-100 delay-[200ms] ease-out"
                inert={selected !== 3}
                style={{ opacity: selected === 3 ? 1 : 0 }}
              >
                <p className="type_base Type_headline2__uHL7C text-balance" style={{ margin: 0 }}>
                  Svegliati nel modo giusto
                </p>
                <p className="type_base Type_body1__rMtpF max-w-[450px] text-pretty" style={{ margin: 0 }}>
                  Il Pod ti sveglia con un calore delicato e una vibrazione, senza svegliare il tuo partner.
                </p>
              </div>
              <div
                aria-hidden={selected !== 4}
                className="col-start-1 row-start-1 flex flex-col items-center gap-7 text-center transition-[opacity,translate] duration-[220ms] translate-x-0 opacity-100 delay-[200ms] ease-out"
                inert={selected !== 4}
                style={{ opacity: selected === 4 ? 1 : 0 }}
              >
                <p className="type_base Type_headline2__uHL7C text-balance" style={{ margin: 0 }}>
                  Sai esattamente come hai dormito
                </p>
                <p className="type_base Type_body1__rMtpF max-w-[450px] text-pretty" style={{ margin: 0 }}>
                  Nell'app ognuno di voi due ha i suoi dati: battito cardiaco, fasi del sonno e molto altro.
                </p>
              </div>
            </div>
          </div>
          <header className="mx-auto flex max-w-[658px] flex-col items-center gap-7 px-5 text-center max-lg:hidden">
            <h2 className="type_base Type_headline2__uHL7C text-balance" style={{ margin: 0 }}>
              <span className="block">Una notte sul Pod, su misura per te</span>
            </h2>
            <p className="type_base Type_body1__rMtpF max-w-[450px]" style={{ margin: 0 }}>
              <span className="block">
                Per tutta la notte il Pod si regola da solo per favorire il sonno REM e quello profondo. E ogni mattina
                la differenza si sente.
                <sup
                  className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
                  data-footnote-order="0"
                  data-footnote-symbol="◊"
                >
                  ◊
                </sup>
              </span>
            </p>
          </header>
          <div className="mt-10 flex flex-col items-center lg:mt-14">
            <div className="relative w-full lg:w-[565px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
                style={{ "--chips-in": "0" } as CSSProperties}
              >
                <div
                  className="absolute flex gap-2.5 rounded-[16.8px] px-2.5 py-3 bg-[rgba(245,245,245,0.34)] backdrop-blur-[42px] backdrop-saturate-[1.4] shadow-[0_24px_44px_0_rgba(0,0,0,0.1)] text-[#151514] items-start"
                  style={
                    {
                      left: "-204px",
                      top: "401px",
                      width: "max-content",
                      maxWidth: "320px",
                      opacity: "calc(var(--chips-in, 1) * var(--chip-in, 1))",
                      "--chip-in": "0",
                      transform: "scale(0.88)",
                    } as CSSProperties
                  }
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-[6.7px] bg-black">
                    <svg
                      viewBox="0 0 32 32"
                      xmlns="http://www.w3.org/2000/svg"
                      width={18}
                      height={18}
                      style={{ color: "white" }}
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="m19.63,10.56c0,.91-.68,1.65-1.51,1.65h-4.22c-.84,0-1.51-.74-1.51-1.65v-2.22c0-.91.68-1.65,1.51-1.65h4.22c.84,0,1.51.74,1.51,1.65v2.22Zm0,13.1c0,.91-.68,1.65-1.51,1.65h-4.22c-.84,0-1.51-.74-1.51-1.65v-3.07c0-.91.68-1.65,1.51-1.65h4.22c.84,0,1.51.74,1.51,1.65v3.07Zm.2-21.04h-7.65c-2.32,0-4.19,2.05-4.19,4.58v3.54c0,1.86,1.01,3.45,2.47,4.17v.66c-1.45.72-2.47,2.31-2.47,4.17v5.07c0,2.53,1.88,4.58,4.19,4.58h7.65c2.32,0,4.19-2.05,4.19-4.58v-5.07c0-1.85-1.01-3.45-2.47-4.17v-.66c1.45-.72,2.47-2.32,2.47-4.17v-3.54c0-2.53-1.88-4.58-4.19-4.58Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <div className="flex gap-2 items-start">
                      <span className="flex-1 text-[11.6px] font-semibold">
                        Il Pod si sta ricalibrando per la tua giornata
                      </span>
                      <span className="text-[9px] leading-[1.4] opacity-40">Adesso</span>
                    </div>
                    <span className="text-[10.9px] leading-[1.25] opacity-90">
                      Raffredda a 20°C per tenerti a tuo agio
                    </span>
                  </div>
                </div>
                <div
                  className="absolute flex gap-2.5 rounded-[16.8px] px-2.5 py-3 bg-[rgba(245,245,245,0.34)] backdrop-blur-[42px] backdrop-saturate-[1.4] shadow-[0_24px_44px_0_rgba(0,0,0,0.1)] text-[#151514] items-center"
                  style={
                    {
                      left: "506px",
                      top: "260px",
                      width: "min-content",
                      zIndex: 2,
                      opacity: "calc(var(--chips-in, 1) * var(--chip-in, 1))",
                      "--chip-in": "0",
                      transform: "scale(0.88)",
                    } as CSSProperties
                  }
                >
                  <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[8.4px] bg-white">
                    <picture className={"[&>img]:w-full w-full"}>
                      <source type="image/avif" srcSet="/eight-sleep/homepage-night-chip-apple-health-9a75f577.avif" />
                      <img
                        className="Img_img__1JKI7"
                        src="/eight-sleep/homepage-night-chip-apple-health-817995fd.png"
                        alt=""
                        loading="lazy"
                        style={{ objectFit: "contain" }}
                      />
                    </picture>
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <div className="flex gap-2 items-center">
                      <span className="flex-1 text-[14.5px] font-medium">Apple Health</span>
                    </div>
                  </div>
                </div>
                <div
                  className="absolute flex gap-2.5 rounded-[16.8px] px-2.5 py-3 bg-[rgba(245,245,245,0.34)] backdrop-blur-[42px] backdrop-saturate-[1.4] shadow-[0_24px_44px_0_rgba(0,0,0,0.1)] text-[#151514] items-center"
                  style={
                    {
                      left: "589px",
                      top: "308px",
                      width: "min-content",
                      opacity: "calc(var(--chips-in, 1) * var(--chip-in, 1))",
                      "--chip-in": "0",
                      transform: "scale(0.88)",
                    } as CSSProperties
                  }
                >
                  <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[8.4px] bg-white">
                    <picture className={"[&>img]:w-full w-full"}>
                      <source
                        type="image/avif"
                        srcSet="/eight-sleep/homepage-night-chip-health-connect-f4a56c5d.avif"
                      />
                      <img
                        className="Img_img__1JKI7"
                        src="/eight-sleep/homepage-night-chip-health-connect-760ab2b3.png"
                        alt=""
                        loading="lazy"
                        style={{ objectFit: "contain" }}
                      />
                    </picture>
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <div className="flex gap-2 items-center">
                      <span className="flex-1 text-[14.5px] font-medium">Health Connect</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative flex w-full flex-col lg:h-[440px] lg:rounded-[20px] lg:bg-white/20 lg:pt-[48px] lg:backdrop-blur-[14.4px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden rounded-[inherit] p-[1.2px] lg:block [background-image:radial-gradient(circle_at_top_left,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.6)_10%,rgba(255,255,255,0.15)_25%,rgba(255,255,255,0)_40%)] !mask-exclude [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)]"
                />
                <div className="relative flex min-h-0 flex-1 flex-col">
                  <div
                    style={{ overflowAnchor: "none" }}
                    className="scrollbar-hidden relative z-[1] flex min-h-0 flex-1 items-center overflow-x-auto overflow-y-hidden px-[calc(50%-min(161px,50vw-40px))] tablet:px-[calc(50%-180px)] lg:px-[calc(50%-161px)] pb-[44px] lg:pb-[86px]"
                    ref={rail}
                    onScroll={onScroll}
                  >
                    <div className="flex shrink-0 items-center">
                      <div className="flex items-center gap-5 lg:gap-10" style={{ marginInlineStart: 0 }} ref={track}>
                        <figure
                          className="relative m-0 shrink-0 snap-start w-[min(322px,100vw-80px)] tablet:w-[360px] lg:w-[322px]"
                          data-moment="0"
                          onClick={() => select(0)}
                          data-current={selected === 0}
                        >
                          <div className="flex flex-col items-center" style={{ opacity: selected === 0 ? 1 : 0.45 }}>
                            <div className="@container w-full tablet:w-[322px]">
                              <div
                                style={{ "--card-h": "116.98", "--card-shift": "11.285000000000004" } as CSSProperties}
                                className={
                                  "[--card-scale:0.5] lg:[--card-scale:1] bg-[#22262D]/75 relative h-[calc(var(--card-h)*var(--card-u))] w-[calc(202.53*var(--card-u))] shrink-0 overflow-hidden [&>*]:translate-y-[calc(var(--card-shift)*var(--card-u))] shadow-[calc(1.09*var(--card-u))_calc(1.09*var(--card-u))_calc(34.9*var(--card-u))_0_rgba(0,0,0,0.55)] [backdrop-filter:blur(calc(20*var(--card-u)))] [--card-u:calc(100cqw/202.53)] rounded-[9.92px] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.45)]!"
                                }
                              >
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute left-[calc(50%_+_1.94*var(--card-u))] top-[calc(108.63*var(--card-u))] h-[calc(182.14*var(--card-u))] w-[calc(229.04*var(--card-u))] -translate-x-1/2 rounded-full bg-[#4F7FFF] opacity-50 [filter:blur(calc(40.9*var(--card-u)))]"
                                />
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute top-[calc(-55.53*var(--card-u))] h-[calc(109.11*var(--card-u))] w-[calc(137.2*var(--card-u))] -translate-x-1/2 rounded-full opacity-50 [filter:blur(calc(24.5*var(--card-u)))]"
                                  style={{
                                    backgroundColor: "rgba(79, 127, 255, 1)",
                                    left: "calc(50% + -44.10 * var(--card-u))",
                                  }}
                                />
                                <div className="absolute left-1/2 top-[calc(8.73*var(--card-u))] flex -translate-x-1/2 border-b-[length:calc(0.55*var(--card-u))] border-white/[0.08] pb-[calc(6.54*var(--card-u))]">
                                  <span className="whitespace-nowrap text-[calc(9.15*var(--card-u))] font-medium uppercase leading-[calc(10.5*var(--card-u))] tracking-[calc(1.647*var(--card-u))] text-white">
                                    Temperatura per dormire
                                  </span>
                                </div>
                                <div className="absolute left-1/2 top-[calc(47.31*var(--card-u))] flex h-[calc(28.36*var(--card-u))] w-[calc(119.56*var(--card-u))] -translate-x-1/2 items-center justify-between">
                                  <span className="flex size-[calc(28.36*var(--card-u))] shrink-0 items-center justify-center rounded-full bg-white/[0.04]">
                                    <svg
                                      viewBox="0 0 24 24"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={24}
                                      height={24}
                                      style={{ color: "white" }}
                                      aria-hidden="true"
                                      focusable="false"
                                      className="size-[calc(15.27*var(--card-u))]"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H20C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75H4C3.58579 12.75 3.25 12.4142 3.25 12Z"
                                        fill="currentColor"
                                      />
                                    </svg>
                                  </span>
                                  <span className="__className_be5a56 w-[calc(49.44*var(--card-u))] text-center text-[calc(30.54*var(--card-u))] font-normal leading-[normal] tracking-[calc(1.22*var(--card-u))] text-white [text-box:trim-both_cap_alphabetic]">
                                    20°
                                  </span>
                                  <span className="flex size-[calc(28.36*var(--card-u))] shrink-0 items-center justify-center rounded-full bg-white/[0.04]">
                                    <svg
                                      viewBox="0 0 24 24"
                                      xmlns="http://www.w3.org/2000/svg"
                                      width={24}
                                      height={24}
                                      style={{ color: "white" }}
                                      aria-hidden="true"
                                      focusable="false"
                                      className="size-[calc(15.27*var(--card-u))]"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M21.5501 11.8896C21.5501 12.3421 21.1832 12.709 20.7307 12.709L12.8194 12.709L12.8194 20.6401C12.8194 21.0927 12.4525 21.4596 11.9999 21.4596C11.5474 21.4596 11.1805 21.0927 11.1805 20.6401L11.1805 12.709L3.26922 12.709C2.81665 12.709 2.44978 12.3421 2.44978 11.8896C2.44978 11.437 2.81665 11.0701 3.26922 11.0701L11.1805 11.0701L11.1805 3.17869C11.1805 2.72613 11.5474 2.35926 11.9999 2.35926C12.4525 2.35926 12.8194 2.72613 12.8194 3.17869L12.8194 11.0701L20.7307 11.0701C21.1832 11.0701 21.5501 11.437 21.5501 11.8896Z"
                                        fill="currentColor"
                                      />
                                    </svg>
                                  </span>
                                </div>
                                <div
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 rounded-[inherit] p-[0.5px] !mask-exclude [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] translate-y-0!"
                                  style={{
                                    backgroundImage:
                                      "linear-gradient(110deg, rgb(255 255 255 / 0.26), rgb(255 255 255 / 0.44))",
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </figure>
                        <figure
                          className="relative m-0 shrink-0 snap-start cursor-pointer w-[min(322px,100vw-80px)] tablet:w-[360px] lg:w-[322px]"
                          data-moment="1"
                          onClick={() => select(1)}
                          data-current={selected === 1}
                        >
                          <div className="flex flex-col items-center" style={{ opacity: selected === 1 ? 1 : 0.45 }}>
                            <div className="aspect-[322/186] w-full overflow-hidden rounded-[9.92px] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.45)] tablet:w-[322px]">
                              <picture className={"[&>img]:h-full [&>img]:w-full"}>
                                <source
                                  type="image/avif"
                                  srcSet="/eight-sleep/homepage-night-widget-deep-sleep-v2-3262b8c7.avif"
                                />
                                <img
                                  className="Img_img__1JKI7"
                                  src="/eight-sleep/homepage-night-widget-deep-sleep-v2-73f5a3fd.png"
                                  alt="Il grafico delle fasi del sonno nell'app, dalle 23:11 alle 7:23, con 1h 20m di sonno profondo e 1h 38m di sonno REM"
                                  loading="lazy"
                                  style={{ objectFit: "cover" }}
                                />
                              </picture>
                            </div>
                          </div>
                        </figure>
                        <figure
                          className="relative m-0 shrink-0 snap-start cursor-pointer w-[min(322px,100vw-80px)] tablet:w-[360px] lg:w-[322px]"
                          data-moment="2"
                          onClick={() => select(2)}
                          data-current={selected === 2}
                        >
                          <div className="flex flex-col items-center" style={{ opacity: selected === 2 ? 1 : 0.45 }}>
                            <div className="aspect-[322/186] w-full overflow-hidden rounded-[9.92px] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.45)] tablet:w-[322px]">
                              <picture className={"[&>img]:h-full [&>img]:w-full"}>
                                <source
                                  type="image/avif"
                                  srcSet="/eight-sleep/homepage-night-widget-snoring-43af3a63.avif"
                                />
                                <img
                                  className="Img_img__1JKI7"
                                  src="/eight-sleep/homepage-night-widget-snoring-d61c27a2.png"
                                  alt="Il controllo dell'inclinazione nell'app, con la Base sollevata sotto la testa di chi dorme"
                                  loading="lazy"
                                  style={{ objectFit: "cover" }}
                                />
                              </picture>
                            </div>
                          </div>
                        </figure>
                        <figure
                          className="relative m-0 shrink-0 snap-start cursor-pointer w-[min(322px,100vw-80px)] tablet:w-[360px] lg:w-[322px]"
                          data-moment="3"
                          onClick={() => select(3)}
                          data-current={selected === 3}
                        >
                          <div className="flex flex-col items-center" style={{ opacity: selected === 3 ? 1 : 0.45 }}>
                            <div className="aspect-[322/186] w-full overflow-hidden rounded-[9.92px] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.45)] tablet:w-[322px]">
                              <picture className={"[&>img]:h-full [&>img]:w-full"}>
                                <source
                                  type="image/avif"
                                  srcSet="/eight-sleep/homepage-night-widget-wake-up-1c82c62c.avif"
                                />
                                <img
                                  className="Img_img__1JKI7"
                                  src="/eight-sleep/homepage-night-widget-wake-up-d94fe382.png"
                                  alt="La finestra di risveglio nell'app, con la sveglia alle 6:45 durante il sonno leggero, tra le 6:30 e le 7:00"
                                  loading="lazy"
                                  style={{ objectFit: "cover" }}
                                />
                              </picture>
                            </div>
                          </div>
                        </figure>
                        <figure
                          className="relative m-0 shrink-0 snap-start cursor-pointer w-[min(322px,100vw-80px)] tablet:w-[360px] lg:w-[322px]"
                          data-moment="4"
                          onClick={() => select(4)}
                          data-current={selected === 4}
                        >
                          <div className="flex flex-col items-center" style={{ opacity: selected === 4 ? 1 : 0.45 }}>
                            <div className="aspect-[322/186] w-full overflow-hidden rounded-[9.92px] shadow-[0_16px_32px_-12px_rgba(0,0,0,0.45)] tablet:w-[322px]">
                              <picture className={"[&>img]:h-full [&>img]:w-full"}>
                                <source
                                  type="image/avif"
                                  srcSet="/eight-sleep/homepage-night-widget-know-how-d1a92d35.avif"
                                />
                                <img
                                  className="Img_img__1JKI7"
                                  src="/eight-sleep/homepage-night-widget-know-how-f09b13fa.png"
                                  alt="Il punteggio di Qualità del sonno nell'app, a quota 96 e nella norma"
                                  loading="lazy"
                                  style={{ objectFit: "cover" }}
                                />
                              </picture>
                            </div>
                          </div>
                        </figure>
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-[var(--focus-x,50%)] z-10 -translate-x-1/2 bottom-2 lg:bottom-12">
                    <div className="flex items-center gap-1.5">
                      {momentCtas.map((cta, index) => (
                        <button
                          type="button"
                          aria-label={"Vai al momento " + (index + 1)}
                          aria-current={selected === index}
                          className="size-1.5 cursor-pointer rounded-full bg-current transition-opacity duration-300"
                          data-cta={cta}
                          key={cta}
                          style={{ opacity: selected === index ? 1 : 0.4 }}
                          onClick={() => select(index)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-6 lg:mt-4">
              <button
                type="button"
                aria-label="Momento precedente"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-current opacity-70 transition-opacity hover:opacity-100 lg:size-14"
                data-cta="home_night_previous"
                onClick={() => select((selected - 1 + momentCtas.length) % momentCtas.length)}
              >
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  aria-hidden="true"
                  focusable="false"
                  className="rtl:-scale-x-100"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10.7621 18.5206C10.4746 18.8188 9.99979 18.8274 9.70162 18.5399L3.4794 12.5399C3.33281 12.3985 3.25 12.2036 3.25 12C3.25 11.7964 3.33281 11.6015 3.4794 11.4601L9.70162 5.46012C9.99979 5.1726 10.4746 5.18123 10.7621 5.4794C11.0496 5.77757 11.041 6.25236 10.7428 6.53988L5.85826 11.25L20 11.25C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75L5.85826 12.75L10.7428 17.4601C11.041 17.7476 11.0496 18.2224 10.7621 18.5206Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Momento successivo"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-current opacity-70 transition-opacity hover:opacity-100 lg:size-14"
                data-cta="home_night_next"
                onClick={() => select((selected + 1) % momentCtas.length)}
              >
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  aria-hidden="true"
                  focusable="false"
                  className="rtl:-scale-x-100"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M13.2379 5.4794C13.5254 5.18123 14.0002 5.1726 14.2984 5.46012L20.5206 11.4601C20.6672 11.6015 20.75 11.7964 20.75 12C20.75 12.2036 20.6672 12.3985 20.5206 12.5399L14.2984 18.5399C14.0002 18.8274 13.5254 18.8188 13.2379 18.5206C12.9504 18.2224 12.959 17.7476 13.2572 17.4601L18.1417 12.75L4 12.75C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25L18.1417 11.25L13.2572 6.53988C12.959 6.25236 12.9504 5.77757 13.2379 5.4794Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
