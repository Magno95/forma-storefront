import type { CSSProperties } from "react";
import { DeferredVideo } from "../deferred-video";

export function LifestyleProfiles() {
  return (
    <div id="for-the-life-you-live-personas" className="flex flex-col gap-20 max-lg:hidden">
      <CouplesProfile />
      <WomensProfile />
      <AthleteProfile />
      <SnoringProfile />
    </div>
  );
}

function CouplesProfile() {
  return (
    <div
      className="relative flex flex-col gap-5 lg:mx-auto lg:grid lg:max-w-[calc(80svh*var(--pa)*1.625+1.25rem)] lg:items-center lg:grid-cols-[8fr_5fr]"
      style={{ "--pa": "0.8629" } as CSSProperties}
    >
      <div className="pointer-events-none text-black absolute inset-x-0 top-[12%] h-[42%]" aria-hidden="true">
        <svg
          viewBox="0 23.478 100 52.200"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="sinusoid-fade-0-55-0-97" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M 0.000,75.679 L 0.417,75.585 L 0.833,75.489 L 1.250,75.389 L 1.667,75.287 L 2.083,75.181 L 2.500,75.073 L 2.917,74.961 L 3.333,74.846 L 3.750,74.729 L 4.167,74.608 L 4.583,74.484 L 5.000,74.358 L 5.417,74.228 L 5.833,74.096 L 6.250,73.960 L 6.667,73.822 L 7.083,73.681 L 7.500,73.537 L 7.917,73.390 L 8.333,73.240 L 8.750,73.088 L 9.167,72.932 L 9.583,72.774 L 10.000,72.613 L 10.417,72.450 L 10.833,72.283 L 11.250,72.114 L 11.667,71.943 L 12.083,71.768 L 12.500,71.591 L 12.917,71.412 L 13.333,71.230 L 13.750,71.045 L 14.167,70.858 L 14.583,70.668 L 15.000,70.476 L 15.417,70.281 L 15.833,70.084 L 16.250,69.884 L 16.667,69.682 L 17.083,69.478 L 17.500,69.271 L 17.917,69.062 L 18.333,68.850 L 18.750,68.637 L 19.167,68.421 L 19.583,68.203 L 20.000,67.982 L 20.417,67.760 L 20.833,67.535 L 21.250,67.308 L 21.667,67.079 L 22.083,66.848 L 22.500,66.615 L 22.917,66.380 L 23.333,66.143 L 23.750,65.904 L 24.167,65.664 L 24.583,65.421 L 25.000,65.176 L 25.417,64.930 L 25.833,64.682 L 26.250,64.431 L 26.667,64.180 L 27.083,63.926 L 27.500,63.671 L 27.917,63.414 L 28.333,63.156 L 28.750,62.896 L 29.167,62.634 L 29.583,62.371 L 30.000,62.106 L 30.417,61.840 L 30.833,61.573 L 31.250,61.304 L 31.667,61.034 L 32.083,60.762 L 32.500,60.489 L 32.917,60.215 L 33.333,59.939 L 33.750,59.663 L 34.167,59.385 L 34.583,59.106 L 35.000,58.826 L 35.417,58.545 L 35.833,58.263 L 36.250,57.980 L 36.667,57.696 L 37.083,57.410 L 37.500,57.125 L 37.917,56.838 L 38.333,56.550 L 38.750,56.262 L 39.167,55.973 L 39.583,55.683 L 40.000,55.392 L 40.417,55.101 L 40.833,54.809 L 41.250,54.517 L 41.667,54.224 L 42.083,53.930 L 42.500,53.636 L 42.917,53.342 L 43.333,53.047 L 43.750,52.752 L 44.167,52.456 L 44.583,52.161 L 45.000,51.865 L 45.417,51.568 L 45.833,51.272 L 46.250,50.975 L 46.667,50.679 L 47.083,50.382 L 47.500,50.085 L 47.917,49.788 L 48.333,49.491 L 48.750,49.194 L 49.167,48.898 L 49.583,48.601 L 50.000,48.305 L 50.417,48.008 L 50.833,47.713 L 51.250,47.417 L 51.667,47.121 L 52.083,46.826 L 52.500,46.532 L 52.917,46.238 L 53.333,45.944 L 53.750,45.651 L 54.167,45.358 L 54.583,45.066 L 55.000,44.774 L 55.417,44.483 L 55.833,44.193 L 56.250,43.903 L 56.667,43.615 L 57.083,43.326 L 57.500,43.039 L 57.917,42.753 L 58.333,42.467 L 58.750,42.183 L 59.167,41.899 L 59.583,41.616 L 60.000,41.335 L 60.417,41.054 L 60.833,40.774 L 61.250,40.496 L 61.667,40.219 L 62.083,39.942 L 62.500,39.668 L 62.917,39.394 L 63.333,39.122 L 63.750,38.850 L 64.167,38.581 L 64.583,38.312 L 65.000,38.046 L 65.417,37.780 L 65.833,37.516 L 66.250,37.254 L 66.667,36.993 L 67.083,36.733 L 67.500,36.476 L 67.917,36.219 L 68.333,35.965 L 68.750,35.712 L 69.167,35.461 L 69.583,35.212 L 70.000,34.964 L 70.417,34.719 L 70.833,34.475 L 71.250,34.233 L 71.667,33.993 L 72.083,33.755 L 72.500,33.519 L 72.917,33.284 L 73.333,33.052 L 73.750,32.822 L 74.167,32.594 L 74.583,32.368 L 75.000,32.145 L 75.417,31.923 L 75.833,31.704 L 76.250,31.486 L 76.667,31.271 L 77.083,31.059 L 77.500,30.848 L 77.917,30.640 L 78.333,30.434 L 78.750,30.231 L 79.167,30.030 L 79.583,29.831 L 80.000,29.635 L 80.417,29.442 L 80.833,29.250 L 81.250,29.062 L 81.667,28.875 L 82.083,28.692 L 82.500,28.511 L 82.917,28.332 L 83.333,28.157 L 83.750,27.983 L 84.167,27.813 L 84.583,27.645 L 85.000,27.480 L 85.417,27.317 L 85.833,27.158 L 86.250,27.001 L 86.667,26.847 L 87.083,26.695 L 87.500,26.547 L 87.917,26.401 L 88.333,26.258 L 88.750,26.119 L 89.167,25.981 L 89.583,25.847 L 90.000,25.716 L 90.417,25.588 L 90.833,25.462 L 91.250,25.340 L 91.667,25.221 L 92.083,25.104 L 92.500,24.991 L 92.917,24.880 L 93.333,24.773 L 93.750,24.669 L 94.167,24.568 L 94.583,24.469 L 95.000,24.374 L 95.417,24.282 L 95.833,24.194 L 96.250,24.108 L 96.667,24.025 L 97.083,23.946 L 97.500,23.869 L 97.917,23.796 L 98.333,23.726 L 98.750,23.660 L 99.167,23.596 L 99.583,23.535 L 100.000,23.478"
            fill="none"
            stroke="url(#sinusoid-fade-0-55-0-97)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          className="absolute mt-px size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-55"
          style={{ left: "69.286%", top: "22.819%" }}
        />
        <span
          className="absolute mt-px size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-55"
          style={{ left: "96.905%", top: "0.960%" }}
        />
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "84.524%", top: "8.028%" }}>
          <span className="block size-[7px] rounded-full bg-current opacity-70 ring-[6px] ring-black/15" />
          <span className="font-plex-mono absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[12px] bottom-full mb-3 text-black/50">
            12:00
          </span>
        </div>
      </div>
      <div className="relative">
        <div className="">
          <div className="@container relative overflow-hidden rounded-[20px] bg-black/[0.06] aspect-[0.8629]">
            <picture className="block absolute inset-0 h-full w-full">
              <source
                media="(max-width: 599px)"
                type="image/avif"
                srcSet="/eight-sleep/pod6-home-couples-dual-zone-ac4b0bd7_poster-1b6f5322.avif"
              />
              <source
                media="(min-width: 600px)"
                type="image/avif"
                srcSet="/eight-sleep/pod6-home-couples-dual-zone-15a8a83a_poster-e08c06e6.avif"
              />
              <img
                src="/eight-sleep/pod6-home-couples-dual-zone-15a8a83a_poster-b50442ad.jpg"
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
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectFit: "cover" }}
              src="/eight-sleep/pod6-home-couples-dual-zone-15a8a83a_h264.mp4"
            />
            <div className="absolute inset-x-0 top-2/3 flex -translate-y-1/2 justify-center">
              <div aria-hidden="true" className="flex w-full items-end justify-center gap-[4%]">
                <div className="flex flex-col items-center gap-3 lg:gap-5">
                  <div
                    style={{ "--card-h": "94.41", "--card-shift": "0" } as CSSProperties}
                    className={
                      "[--card-scale:0.5] lg:[--card-scale:1] bg-[#22262D]/75 relative h-[calc(var(--card-h)*var(--card-u))] w-[calc(202.53*var(--card-u))] shrink-0 overflow-hidden rounded-[calc(8.7252*var(--card-u))] [&>*]:translate-y-[calc(var(--card-shift)*var(--card-u))] shadow-[calc(1.09*var(--card-u))_calc(1.09*var(--card-u))_calc(34.9*var(--card-u))_0_rgba(0,0,0,0.55)] [backdrop-filter:blur(calc(20*var(--card-u)))] [--card-u:0.2059cqw] lg:[--card-u:0.1926cqw]"
                    }
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[calc(50%_+_1.94*var(--card-u))] top-[calc(108.63*var(--card-u))] h-[calc(182.14*var(--card-u))] w-[calc(229.04*var(--card-u))] -translate-x-1/2 rounded-full bg-[#4F7FFF] opacity-50 [filter:blur(calc(40.9*var(--card-u)))]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[calc(-55.53*var(--card-u))] h-[calc(109.11*var(--card-u))] w-[calc(137.2*var(--card-u))] -translate-x-1/2 rounded-full opacity-50 [filter:blur(calc(24.5*var(--card-u)))]"
                      style={{ backgroundColor: "rgba(79, 127, 255, 1)", left: "calc(50% + -44.10 * var(--card-u))" }}
                    />
                    <div className="absolute left-1/2 top-[calc(8.73*var(--card-u))] flex -translate-x-1/2 border-b-[length:calc(0.55*var(--card-u))] border-white/[0.08] pb-[calc(6.54*var(--card-u))]">
                      <span className="whitespace-nowrap text-[calc(9.15*var(--card-u))] font-medium uppercase leading-[calc(10.5*var(--card-u))] tracking-[calc(1.647*var(--card-u))] text-white">
                        Lato sinistro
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
                        18°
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
                        backgroundImage: "linear-gradient(110deg, rgb(255 255 255 / 0.26), rgb(255 255 255 / 0.44))",
                      }}
                    />
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3 lg:gap-5">
                  <div
                    style={{ "--card-h": "94.41", "--card-shift": "0" } as CSSProperties}
                    className={
                      "[--card-scale:0.5] lg:[--card-scale:1] bg-[#22262D]/75 relative h-[calc(var(--card-h)*var(--card-u))] w-[calc(202.53*var(--card-u))] shrink-0 overflow-hidden rounded-[calc(8.7252*var(--card-u))] [&>*]:translate-y-[calc(var(--card-shift)*var(--card-u))] shadow-[calc(1.09*var(--card-u))_calc(1.09*var(--card-u))_calc(34.9*var(--card-u))_0_rgba(0,0,0,0.55)] [backdrop-filter:blur(calc(20*var(--card-u)))] [--card-u:0.2059cqw] lg:[--card-u:0.1926cqw]"
                    }
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[calc(50%_+_1.94*var(--card-u))] top-[calc(108.63*var(--card-u))] h-[calc(182.14*var(--card-u))] w-[calc(229.04*var(--card-u))] -translate-x-1/2 rounded-full bg-[#4F7FFF] opacity-50 [filter:blur(calc(40.9*var(--card-u)))]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[calc(-55.53*var(--card-u))] h-[calc(109.11*var(--card-u))] w-[calc(137.2*var(--card-u))] -translate-x-1/2 rounded-full opacity-50 [filter:blur(calc(24.5*var(--card-u)))]"
                      style={{ backgroundColor: "rgba(185, 55, 55, 1)", left: "calc(50% + 44.10 * var(--card-u))" }}
                    />
                    <div className="absolute left-1/2 top-[calc(8.73*var(--card-u))] flex -translate-x-1/2 border-b-[length:calc(0.55*var(--card-u))] border-white/[0.08] pb-[calc(6.54*var(--card-u))]">
                      <span className="whitespace-nowrap text-[calc(9.15*var(--card-u))] font-medium uppercase leading-[calc(10.5*var(--card-u))] tracking-[calc(1.647*var(--card-u))] text-white">
                        Lato destro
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
                        24°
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
                        backgroundImage: "linear-gradient(110deg, rgb(255 255 255 / 0.26), rgb(255 255 255 / 0.44))",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-5 px-5 text-center lg:px-10 relative">
        <h3 className="type_base Type_headline3__oK15M max-w-[497px] text-balance text-black" style={{ margin: 0 }}>
          Pensato per le coppie
        </h3>
        <p
          className="type_base Type_headline5__do08K max-w-[497px] text-balance font-medium! text-black"
          style={{ margin: 0 }}
        >
          Mai più liti sulla temperatura
        </p>
        <p className="type_base Type_body2__7cQr6 max-w-[560px] text-pretty text-black" style={{ margin: 0 }}>
          Raffredda o riscalda il tuo lato esattamente come piace a te, da 12°C a 43°C. Quello che succede dal lato del
          tuo partner non ti tocca.
          <sup
            className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
            data-footnote-order="1"
            data-footnote-symbol="⧫⧫"
          >
            ⧫⧫
          </sup>
        </p>
      </div>
    </div>
  );
}

function WomensProfile() {
  return (
    <div
      className="relative flex flex-col gap-5 lg:mx-auto lg:grid lg:max-w-[calc(80svh*var(--pa)*1.625+1.25rem)] lg:items-center lg:grid-cols-[5fr_8fr]"
      style={{ "--pa": "0.9921" } as CSSProperties}
    >
      <div className="relative lg:order-2">
        <div className="">
          <div className="@container relative overflow-hidden rounded-[20px] aspect-[0.8333] md:aspect-[0.9921]">
            <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
              <source
                media="(min-width: 768px)"
                srcSet="/eight-sleep/homepage-ftlyl-womens-health-desktop-clean-59adcb3f.jpg"
              />
              <source
                media="(max-width: 767px)"
                srcSet="/eight-sleep/homepage-ftlyl-womens-health-mobile-clean-1459d00d.jpg"
              />
              <img
                className="Img_img__1JKI7"
                src="/eight-sleep/homepage-ftlyl-womens-health-desktop-clean-59adcb3f.jpg"
                alt="Una donna incinta seduta ai piedi del letto"
                loading="lazy"
                style={{ objectFit: "cover" }}
              />
            </picture>
            <div className="pointer-events-none absolute left-[34.3284cqw] top-[10cqw] w-[63.0448cqw] h-[42.5373cqw] md:left-[38.7863cqw] md:top-[15.9631cqw] md:w-[56.9921cqw] md:h-[38.5224cqw] [container-type:size]">
              <div
                className="absolute flex w-max flex-col text-left"
                style={{
                  right: "90.0463cqw",
                  top: "23.0324cqw",
                  gap: "10.1199cqw",
                  fontFamily: "var(--font-neue-montreal)",
                  fontSize: "3.1056cqw",
                  lineHeight: 1.3999701848539057,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.7)",
                  whiteSpace: "nowrap",
                }}
              >
                <span>Caldo</span>
                <span>Neutro</span>
                <span>Freddo</span>
              </div>
              <div
                className="absolute overflow-hidden"
                style={{
                  left: "11.4815cqw",
                  top: "14.7454cqw",
                  width: "88.5185cqw",
                  height: "46.5741cqw",
                  borderRadius: "3.7269cqw",
                  backgroundImage:
                    "radial-gradient(86.15% 70.14% at 50% 84%, rgba(163,182,198,0.15) 0%, rgba(163,182,198,0) 100%), linear-gradient(rgba(0,0,0,0.43), rgba(0,0,0,0.43))",
                  backdropFilter: "blur(9.0509cqw)",
                  WebkitBackdropFilter: "blur(9.0509cqw)",
                  boxShadow: "0 21.7264cqw 43.4525cqw -8.1475cqw rgba(0,0,0,0.4)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ backgroundImage: "linear-gradient(180deg, #FF758F 0%, #76A2FF 100%)", opacity: 0.15 }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    borderRadius: "inherit",
                    padding: "max(1px, 0.2905cqw)",
                    background:
                      "linear-gradient(143deg, rgb(255 255 255 / 0.1) 0%, rgb(255 255 255 / 0.2) 40%, rgb(255 255 255 / 0.4) 60%, rgb(255 255 255 / 0.1) 100%)",
                    WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    WebkitMaskComposite: "xor",
                    mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    maskComposite: "exclude",
                  }}
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "34.2130cqw",
                  top: "14.9537cqw",
                  width: "0.1824cqw",
                  height: "46.2731cqw",
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(255,255,255,0.24) 0, rgba(255,255,255,0.24) 0.4866cqw, transparent 0.4866cqw, transparent 0.9731cqw)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "59.0741cqw",
                  top: "14.9537cqw",
                  width: "0.1824cqw",
                  height: "46.2731cqw",
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(255,255,255,0.24) 0, rgba(255,255,255,0.24) 0.4866cqw, transparent 0.4866cqw, transparent 0.9731cqw)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "83.9120cqw",
                  top: "14.9537cqw",
                  width: "0.1824cqw",
                  height: "46.2731cqw",
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(255,255,255,0.24) 0, rgba(255,255,255,0.24) 0.4866cqw, transparent 0.4866cqw, transparent 0.9731cqw)",
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 382.4 201.2"
                fill="none"
                className="absolute"
                style={{ left: "11.4815cqw", top: "14.7454cqw", width: "88.5185cqw", height: "46.5741cqw" }}
              >
                <defs>
                  <linearGradient
                    id="ftlyl-wh-body-2"
                    gradientUnits="objectBoundingBox"
                    x1="1.0789"
                    y1="0.0078"
                    x2="-0.031"
                    y2="1.0703"
                  >
                    <stop offset="0" stopColor="#F74D54" />
                    <stop offset="0.553" stopColor="#FF758F" />
                    <stop offset="1" stopColor="#C1D5FF" />
                  </linearGradient>
                  <linearGradient
                    id="ftlyl-wh-pod-2"
                    gradientUnits="objectBoundingBox"
                    x1="0.1766"
                    y1="0.1866"
                    x2="1.0359"
                    y2="1.0672"
                  >
                    <stop offset="0" stopColor="#C1D5FF" />
                    <stop offset="0.37" stopColor="#4968A2" />
                    <stop offset="1" stopColor="#6497F3" />
                  </linearGradient>
                </defs>
                <g transform="translate(0 39.8)">
                  <path
                    d="M0 69.524C68.663 64.636 131.407 56.488 197.703 36.935C254.3 20.241 314.312 7.604 382.383 0"
                    stroke="url(#ftlyl-wh-body-2)"
                    strokeWidth="2.628"
                  />
                </g>
                <g transform="translate(0 109.3)">
                  <path
                    d="M0 0C68.663 4.766 131.408 12.71 197.703 31.775C254.303 48.051 314.312 60.372 382.383 67.786"
                    stroke="url(#ftlyl-wh-pod-2)"
                    strokeWidth="2.628"
                  />
                </g>
              </svg>
              <div>
                <span
                  aria-hidden="true"
                  className="absolute"
                  style={{
                    left: "39.1667cqw",
                    top: "7.5926cqw",
                    width: "0.3042cqw",
                    height: "29.1579cqw",
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, #D06F8A 0, #D06F8A 0.6083cqw, transparent 0.6083cqw, transparent 1.2167cqw)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute rounded-full bg-white"
                  style={{
                    left: "38.2539cqw",
                    top: "35.6856cqw",
                    width: "2.1296cqw",
                    height: "2.1296cqw",
                    boxShadow: "0 0 1.2269cqw rgba(0,0,0,0.35)",
                  }}
                />
                <span
                  className="absolute flex w-max -translate-x-1/2 items-center justify-center rounded-full whitespace-nowrap"
                  style={{
                    left: "39.1667cqw",
                    top: 0,
                    height: "7.2917cqw",
                    paddingInline: "2.4306cqw",
                    backgroundImage:
                      "linear-gradient(rgba(208,111,138,0.25), rgba(208,111,138,0.25)), linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))",
                    color: "#FF758F",
                    fontSize: "3.7266cqw",
                    lineHeight: 1.3,
                    fontWeight: 500,
                  }}
                >
                  Il corpo si scalda
                </span>
              </div>
              <div>
                <span
                  aria-hidden="true"
                  className="absolute"
                  style={{
                    left: "78.4028cqw",
                    top: "7.6157cqw",
                    width: "0.3042cqw",
                    height: "44.9049cqw",
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, #FFFFFF 0, #FFFFFF 0.6083cqw, transparent 0.6083cqw, transparent 1.2167cqw)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute rounded-full bg-white"
                  style={{
                    left: "77.4900cqw",
                    top: "51.4558cqw",
                    width: "2.1296cqw",
                    height: "2.1296cqw",
                    boxShadow: "0 0 1.2269cqw rgba(0,0,0,0.35)",
                  }}
                />
                <span
                  className="absolute flex w-max -translate-x-1/2 items-center justify-center rounded-full whitespace-nowrap"
                  style={{
                    left: "78.4028cqw",
                    top: 0,
                    height: "7.2917cqw",
                    paddingInline: "2.4306cqw",
                    backgroundImage:
                      "linear-gradient(rgba(100,151,243,0.2), rgba(100,151,243,0.2)), linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))",
                    color: "#6497F3",
                    fontSize: "3.7266cqw",
                    lineHeight: 1.3,
                    fontWeight: 500,
                  }}
                >
                  Il Pod raffredda
                </span>
              </div>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "11.4815cqw",
                  top: "63.1944cqw",
                  fontFamily: "var(--font-neue-montreal)",
                  fontSize: "3.1056cqw",
                  lineHeight: 1.3999701848539057,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.7)",
                  whiteSpace: "nowrap",
                }}
              >
                W0
              </span>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "34.5833cqw",
                  top: "63.1944cqw",
                  fontFamily: "var(--font-neue-montreal)",
                  fontSize: "3.1056cqw",
                  lineHeight: 1.3999701848539057,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.7)",
                  whiteSpace: "nowrap",
                }}
              >
                W10
              </span>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "59.5370cqw",
                  top: "63.1944cqw",
                  fontFamily: "var(--font-neue-montreal)",
                  fontSize: "3.1056cqw",
                  lineHeight: 1.3999701848539057,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.7)",
                  whiteSpace: "nowrap",
                }}
              >
                W20
              </span>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "84.7917cqw",
                  top: "63.1944cqw",
                  fontFamily: "var(--font-neue-montreal)",
                  fontSize: "3.1056cqw",
                  lineHeight: 1.3999701848539057,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.7)",
                  whiteSpace: "nowrap",
                }}
              >
                W30
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-5 px-5 text-center lg:px-10 relative lg:order-1">
        <h3 className="type_base Type_headline3__oK15M max-w-[497px] text-balance text-black" style={{ margin: 0 }}>
          Pensato per le donne
        </h3>
        <p
          className="type_base Type_headline5__do08K max-w-[497px] text-balance font-medium! text-black"
          style={{ margin: 0 }}
        >
          Il tuo corpo cambia. Il tuo letto anche.
        </p>
        <p className="type_base Type_body2__7cQr6 max-w-[560px] text-pretty text-black" style={{ margin: 0 }}>
          Dal raffreddamento rapido durante le vampate ai cambiamenti graduali della gravidanza, il Pod segue il tuo
          corpo passo dopo passo.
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
  );
}

function AthleteProfile() {
  return (
    <div
      className="relative flex flex-col gap-5 lg:mx-auto lg:grid lg:max-w-[calc(80svh*var(--pa)*1.625+1.25rem)] lg:items-center lg:grid-cols-[5fr_8fr]"
      style={{ "--pa": "0.8629" } as CSSProperties}
    >
      <div className="relative">
        <div className="">
          <div className="@container relative overflow-hidden rounded-[20px] aspect-[0.8629]">
            <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
              <source
                media="(min-width: 768px)"
                srcSet="/eight-sleep/pod6-homepage-ftlyl-training-plate-03f018c3.png"
              />
              <source
                media="(max-width: 767px)"
                srcSet="/eight-sleep/pod6-homepage-ftlyl-training-plate-085ac0f1.png"
              />
              <img
                className="Img_img__1JKI7"
                src="/eight-sleep/pod6-homepage-ftlyl-training-plate-03f018c3.png"
                alt="Un tennista a metà servizio"
                loading="lazy"
                style={{ objectFit: "cover" }}
              />
            </picture>
            <div className="absolute top-[2.9907cqw] left-[2.9907cqw] flex items-center gap-[2.9944cqw] origin-top-left scale-[1.14] md:scale-100">
              <span className="font-neue-montreal inline-flex h-[6.5421cqw] items-center gap-[0.725cqw] rounded-full border-[max(1px,0.1012cqw)] border-white/[0.14] bg-white/20 pr-[2.9002cqw] pl-[2.3266cqw] text-[2.5492cqw] leading-[1.2] font-medium whitespace-nowrap text-white backdrop-blur-[1.4501cqw]">
                <svg aria-hidden="true" viewBox="0 0 12.84 12.84" fill="none" className="size-[2.4cqw] shrink-0">
                  <path
                    d="M2.2 6.9 L4.9 9.6 L10.6 3.4"
                    stroke="currentColor"
                    strokeWidth="1.29"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Corsa
              </span>
              <span className="font-neue-montreal inline-flex h-[6.5421cqw] items-center gap-[0.725cqw] rounded-full border-[max(1px,0.1012cqw)] border-white/[0.14] bg-white/20 pr-[2.9002cqw] pl-[2.3266cqw] text-[2.5492cqw] leading-[1.2] font-medium whitespace-nowrap text-white backdrop-blur-[1.4501cqw]">
                <svg aria-hidden="true" viewBox="0 0 12.84 12.84" fill="none" className="size-[2.4cqw] shrink-0">
                  <path
                    d="M2.2 6.9 L4.9 9.6 L10.6 3.4"
                    stroke="currentColor"
                    strokeWidth="1.29"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Tennis
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-[3.7%] isolate flex flex-col items-center gap-[3.7385cqw]">
              <div
                className="flex w-[77.5701cqw] flex-col items-center gap-[2.9907cqw] rounded-[2.243cqw] p-[4.486cqw] backdrop-blur-[3.7383cqw] origin-bottom scale-[1.12] md:scale-100"
                style={{
                  backgroundImage:
                    "radial-gradient(78.1% 63.6% at 50% 100%, rgba(163,182,198,0.25) 0%, rgba(163,182,198,0) 100%), linear-gradient(rgba(0,0,0,0.33), rgba(0,0,0,0.33))",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    borderRadius: "inherit",
                    padding: "max(1px, 0.1869cqw)",
                    background:
                      "linear-gradient(180deg, rgb(255 255 255 / 0.14) 0%, rgb(255 255 255 / 0.04) 67.9%, rgb(255 255 255 / 0.06) 100%)",
                    WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    WebkitMaskComposite: "xor",
                    mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    maskComposite: "exclude",
                  }}
                />
                <p className="font-neue-montreal m-0 max-w-[50cqw] text-center text-[2.8037cqw] leading-[1.2] font-medium tracking-[-0.028cqw] text-white">
                  Il Pod resta più fresco per favorire il recupero mentre dormi.
                </p>
                <div className="flex items-center justify-center">
                  <span className="flex flex-col items-center justify-center gap-[0.7477cqw] px-[2.243cqw] text-white/50">
                    <span className="__className_3ab0fa text-[4.486cqw] leading-none font-normal tracking-[0.1794cqw]">
                      20°C
                    </span>
                    <span className="font-neue-montreal text-[2.6168cqw] leading-[1.1429] tracking-[0.0262cqw]">
                      Attuale
                    </span>
                  </span>
                  <span className="flex flex-col items-center justify-center gap-[0.7477cqw] px-[2.243cqw] text-white">
                    <span className="__className_3ab0fa text-[4.486cqw] leading-none font-normal tracking-[0.1794cqw]">
                      19°C
                    </span>
                    <span className="font-neue-montreal text-[2.6168cqw] leading-[1.1429] tracking-[0.0262cqw]">
                      Aggiornato
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-5 px-5 text-center lg:px-10 relative">
        <h3 className="type_base Type_headline3__oK15M max-w-[497px] text-balance text-black" style={{ margin: 0 }}>
          Pensato per gli atleti
        </h3>
        <p
          className="type_base Type_headline5__do08K max-w-[497px] text-balance font-medium! text-black"
          style={{ margin: 0 }}
        >
          Allenamento intenso? Il Pod supporta il tuo recupero.
        </p>
        <p className="type_base Type_body2__7cQr6 max-w-[560px] text-pretty text-black" style={{ margin: 0 }}>
          Grazie all'integrazione con le app di fitness e ai tag, il Pod se ne accorge e può abbassare da solo la
          temperatura per favorire il recupero mentre dormi.
          <sup
            className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
            data-footnote-order="0"
            data-footnote-symbol="◊"
          >
            ◊
          </sup>
          <sup
            className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
            data-footnote-order="1"
            data-footnote-symbol="⧫⧫"
          >
            ⧫⧫
          </sup>
        </p>
      </div>
    </div>
  );
}

function SnoringProfile() {
  return (
    <div
      className="relative flex flex-col gap-5 lg:mx-auto lg:grid lg:max-w-[calc(80svh*var(--pa)*1.625+1.25rem)] lg:items-center lg:grid-cols-[5fr_8fr]"
      style={{ "--pa": "0.996" } as CSSProperties}
    >
      <div className="relative lg:order-2">
        <div className="">
          <div className="@container relative overflow-hidden rounded-[20px] aspect-[0.996]">
            <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
              <source media="(min-width: 768px)" srcSet="/eight-sleep/42bca46ccf1e7ec8-c97cd4f9.jpg" />
              <source media="(max-width: 767px)" srcSet="/eight-sleep/42bca46ccf1e7ec8-68faf19b.jpg" />
              <img
                className="Img_img__1JKI7"
                src="/eight-sleep/42bca46ccf1e7ec8-c97cd4f9.jpg"
                alt="Una coppia che dorme in una camera buia, uno dei due sulla schiena"
                loading="lazy"
                style={{ objectFit: "cover" }}
              />
            </picture>
            <div className="pointer-events-none absolute bottom-[6.3%] left-[6.3%] w-[42%]">
              <div className="overflow-hidden rounded-[2.39cqw] backdrop-blur-md">
                <picture className={"block [&>img]:h-auto [&>img]:w-full"}>
                  <source type="image/avif" srcSet="/eight-sleep/homepage-explore-snoring-overlay-v2-87f3d461.avif" />
                  <img
                    className="Img_img__1JKI7"
                    src="/eight-sleep/homepage-explore-snoring-overlay-v2-1219c8e0.png"
                    alt=""
                    loading="lazy"
                    style={{ objectFit: "contain" }}
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-5 px-5 text-center lg:px-10 relative lg:order-1">
        <h3 className="type_base Type_headline3__oK15M max-w-[497px] text-balance text-black" style={{ margin: 0 }}>
          Pensato per notti più tranquille
        </h3>
        <p
          className="type_base Type_headline5__do08K max-w-[497px] text-balance font-medium! text-black"
          style={{ margin: 0 }}
        >
          Il problema del russare, finalmente risolto
        </p>
        <p className="type_base Type_body2__7cQr6 max-w-[560px] text-pretty text-black" style={{ margin: 0 }}>
          Il Pod riconosce il russare e, con la Base, ti solleva la testa in silenzio per ridurlo fino al 45%.
          <sup
            className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
            data-footnote-order="2"
            data-footnote-symbol="†"
          >
            †
          </sup>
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
  );
}

export function CouplesMedia() {
  return (
    <>
      <picture className="block absolute inset-0 h-full w-full object-cover">
        <source
          media="(max-width: 599px)"
          type="image/avif"
          srcSet="/eight-sleep/pod6-home-couples-dual-zone-2ebadc0d_poster-016c076b.avif"
        />
        <source
          media="(min-width: 600px)"
          type="image/avif"
          srcSet="/eight-sleep/pod6-home-couples-dual-zone-f142e694_poster-38cc061f.avif"
        />
        <img
          src="/eight-sleep/pod6-home-couples-dual-zone-f142e694_poster-09cf9fae.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full"
          style={{ objectFit: "cover", objectPosition: "50% 0%" }}
        />
      </picture>
      <DeferredVideo
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="none"
        muted
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "50% 0%", objectFit: "cover" }}
        src="/eight-sleep/pod6-home-couples-dual-zone-f142e694_h264.mp4"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          width: "89.333%",
          aspectRatio: "303 / 68.41263812768477",
          borderRadius: "0.00% / 0.00%",
          left: "5.333%",
          top: "58.667%",
        }}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 @container">
            <div aria-hidden="true" dir="ltr" className="flex w-full items-end justify-between h-full">
              <div className="flex flex-col items-center gap-[9px]">
                <div
                  style={{ "--card-h": "94.41", "--card-shift": "0" } as CSSProperties}
                  className={
                    "[--card-scale:0.5] lg:[--card-scale:1] bg-[#22262D]/75 relative h-[calc(var(--card-h)*var(--card-u))] w-[calc(202.53*var(--card-u))] shrink-0 overflow-hidden rounded-[calc(8.7252*var(--card-u))] [&>*]:translate-y-[calc(var(--card-shift)*var(--card-u))] shadow-[calc(1.09*var(--card-u))_calc(1.09*var(--card-u))_calc(34.9*var(--card-u))_0_rgba(0,0,0,0.55)] [backdrop-filter:blur(calc(20*var(--card-u)))] [--card-u:0.2391cqw]"
                  }
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[calc(50%_+_1.94*var(--card-u))] top-[calc(108.63*var(--card-u))] h-[calc(182.14*var(--card-u))] w-[calc(229.04*var(--card-u))] -translate-x-1/2 rounded-full bg-[#4F7FFF] opacity-50 [filter:blur(calc(40.9*var(--card-u)))]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[calc(-55.53*var(--card-u))] h-[calc(109.11*var(--card-u))] w-[calc(137.2*var(--card-u))] -translate-x-1/2 rounded-full opacity-50 [filter:blur(calc(24.5*var(--card-u)))]"
                    style={{ backgroundColor: "rgba(79, 127, 255, 1)", left: "calc(50% + -44.10 * var(--card-u))" }}
                  />
                  <div className="absolute left-1/2 top-[calc(8.73*var(--card-u))] flex -translate-x-1/2 border-b-[length:calc(0.55*var(--card-u))] border-white/[0.08] pb-[calc(6.54*var(--card-u))]">
                    <span className="whitespace-nowrap text-[calc(9.15*var(--card-u))] font-medium uppercase leading-[calc(10.5*var(--card-u))] tracking-[calc(1.647*var(--card-u))] text-white">
                      Lato sinistro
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
                      18°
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
                      backgroundImage: "linear-gradient(110deg, rgb(255 255 255 / 0.26), rgb(255 255 255 / 0.44))",
                    }}
                  />
                </div>
              </div>
              <div className="flex flex-col items-center gap-[9px]">
                <div
                  style={{ "--card-h": "94.41", "--card-shift": "0" } as CSSProperties}
                  className={
                    "[--card-scale:0.5] lg:[--card-scale:1] bg-[#22262D]/75 relative h-[calc(var(--card-h)*var(--card-u))] w-[calc(202.53*var(--card-u))] shrink-0 overflow-hidden rounded-[calc(8.7252*var(--card-u))] [&>*]:translate-y-[calc(var(--card-shift)*var(--card-u))] shadow-[calc(1.09*var(--card-u))_calc(1.09*var(--card-u))_calc(34.9*var(--card-u))_0_rgba(0,0,0,0.55)] [backdrop-filter:blur(calc(20*var(--card-u)))] [--card-u:0.2391cqw]"
                  }
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[calc(50%_+_1.94*var(--card-u))] top-[calc(108.63*var(--card-u))] h-[calc(182.14*var(--card-u))] w-[calc(229.04*var(--card-u))] -translate-x-1/2 rounded-full bg-[#4F7FFF] opacity-50 [filter:blur(calc(40.9*var(--card-u)))]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[calc(-55.53*var(--card-u))] h-[calc(109.11*var(--card-u))] w-[calc(137.2*var(--card-u))] -translate-x-1/2 rounded-full opacity-50 [filter:blur(calc(24.5*var(--card-u)))]"
                    style={{ backgroundColor: "rgba(185, 55, 55, 1)", left: "calc(50% + 44.10 * var(--card-u))" }}
                  />
                  <div className="absolute left-1/2 top-[calc(8.73*var(--card-u))] flex -translate-x-1/2 border-b-[length:calc(0.55*var(--card-u))] border-white/[0.08] pb-[calc(6.54*var(--card-u))]">
                    <span className="whitespace-nowrap text-[calc(9.15*var(--card-u))] font-medium uppercase leading-[calc(10.5*var(--card-u))] tracking-[calc(1.647*var(--card-u))] text-white">
                      Lato destro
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
                      24°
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
                      backgroundImage: "linear-gradient(110deg, rgb(255 255 255 / 0.26), rgb(255 255 255 / 0.44))",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function WomensMedia() {
  return (
    <>
      <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
        <source
          media="(max-width: 639px)"
          type="image/avif"
          srcSet="/eight-sleep/homepage-ftlyl-card-women-9bb632ba.avif"
        />
        <source
          media="(min-width: 640px)"
          type="image/avif"
          srcSet="/eight-sleep/homepage-ftlyl-card-women-e238b3dc.avif"
        />
        <source type="image/avif" srcSet="/eight-sleep/homepage-ftlyl-card-women-e238b3dc.avif" />
        <img
          className="Img_img__1JKI7"
          src="/eight-sleep/homepage-ftlyl-card-women-01185bc2.jpg"
          alt="Una donna incinta seduta ai piedi del letto"
          loading="lazy"
          style={{ objectFit: "cover", objectPosition: "65% 50%" }}
        />
      </picture>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          width: "58.667%",
          aspectRatio: "211.2 / 142.5",
          borderRadius: "0.00% / 0.00%",
          right: "4.000%",
          top: "4.267%",
        }}
      >
        <div className="absolute inset-0">
          <div className="pointer-events-none absolute inset-0 [container-type:size]">
            <div
              className="absolute flex w-max flex-col text-left"
              style={{
                right: "90.0463cqw",
                top: "23.0324cqw",
                gap: "10.1199cqw",
                fontFamily: "var(--font-neue-montreal)",
                fontSize: "3.1056cqw",
                lineHeight: 1.3999701848539057,
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                whiteSpace: "nowrap",
              }}
            >
              <span>Caldo</span>
              <span>Neutro</span>
              <span>Freddo</span>
            </div>
            <div
              className="absolute overflow-hidden"
              style={{
                left: "11.4815cqw",
                top: "14.7454cqw",
                width: "88.5185cqw",
                height: "46.5741cqw",
                borderRadius: "3.7269cqw",
                backgroundImage:
                  "radial-gradient(86.15% 70.14% at 50% 84%, rgba(163,182,198,0.15) 0%, rgba(163,182,198,0) 100%), linear-gradient(rgba(0,0,0,0.43), rgba(0,0,0,0.43))",
                backdropFilter: "blur(9.0509cqw)",
                WebkitBackdropFilter: "blur(9.0509cqw)",
                boxShadow: "0 21.7264cqw 43.4525cqw -8.1475cqw rgba(0,0,0,0.4)",
              }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0"
                style={{ backgroundImage: "linear-gradient(180deg, #FF758F 0%, #76A2FF 100%)", opacity: 0.15 }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  borderRadius: "inherit",
                  padding: "max(1px, 0.2905cqw)",
                  background:
                    "linear-gradient(143deg, rgb(255 255 255 / 0.1) 0%, rgb(255 255 255 / 0.2) 40%, rgb(255 255 255 / 0.4) 60%, rgb(255 255 255 / 0.1) 100%)",
                  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  maskComposite: "exclude",
                }}
              />
            </div>
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "34.2130cqw",
                top: "14.9537cqw",
                width: "0.1824cqw",
                height: "46.2731cqw",
                backgroundImage:
                  "repeating-linear-gradient(to bottom, rgba(255,255,255,0.24) 0, rgba(255,255,255,0.24) 0.4866cqw, transparent 0.4866cqw, transparent 0.9731cqw)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "59.0741cqw",
                top: "14.9537cqw",
                width: "0.1824cqw",
                height: "46.2731cqw",
                backgroundImage:
                  "repeating-linear-gradient(to bottom, rgba(255,255,255,0.24) 0, rgba(255,255,255,0.24) 0.4866cqw, transparent 0.4866cqw, transparent 0.9731cqw)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "83.9120cqw",
                top: "14.9537cqw",
                width: "0.1824cqw",
                height: "46.2731cqw",
                backgroundImage:
                  "repeating-linear-gradient(to bottom, rgba(255,255,255,0.24) 0, rgba(255,255,255,0.24) 0.4866cqw, transparent 0.4866cqw, transparent 0.9731cqw)",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 382.4 201.2"
              fill="none"
              className="absolute"
              style={{ left: "11.4815cqw", top: "14.7454cqw", width: "88.5185cqw", height: "46.5741cqw" }}
            >
              <defs>
                <linearGradient
                  id="ftlyl-wh-body-1"
                  gradientUnits="objectBoundingBox"
                  x1="1.0789"
                  y1="0.0078"
                  x2="-0.031"
                  y2="1.0703"
                >
                  <stop offset="0" stopColor="#F74D54" />
                  <stop offset="0.553" stopColor="#FF758F" />
                  <stop offset="1" stopColor="#C1D5FF" />
                </linearGradient>
                <linearGradient
                  id="ftlyl-wh-pod-1"
                  gradientUnits="objectBoundingBox"
                  x1="0.1766"
                  y1="0.1866"
                  x2="1.0359"
                  y2="1.0672"
                >
                  <stop offset="0" stopColor="#C1D5FF" />
                  <stop offset="0.37" stopColor="#4968A2" />
                  <stop offset="1" stopColor="#6497F3" />
                </linearGradient>
              </defs>
              <g transform="translate(0 39.8)">
                <path
                  d="M0 69.524C68.663 64.636 131.407 56.488 197.703 36.935C254.3 20.241 314.312 7.604 382.383 0"
                  stroke="url(#ftlyl-wh-body-1)"
                  strokeWidth="2.628"
                />
              </g>
              <g transform="translate(0 109.3)">
                <path
                  d="M0 0C68.663 4.766 131.408 12.71 197.703 31.775C254.303 48.051 314.312 60.372 382.383 67.786"
                  stroke="url(#ftlyl-wh-pod-1)"
                  strokeWidth="2.628"
                />
              </g>
            </svg>
            <div>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "39.1667cqw",
                  top: "7.5926cqw",
                  width: "0.3042cqw",
                  height: "29.1579cqw",
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, #D06F8A 0, #D06F8A 0.6083cqw, transparent 0.6083cqw, transparent 1.2167cqw)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute rounded-full bg-white"
                style={{
                  left: "38.2539cqw",
                  top: "35.6856cqw",
                  width: "2.1296cqw",
                  height: "2.1296cqw",
                  boxShadow: "0 0 1.2269cqw rgba(0,0,0,0.35)",
                }}
              />
              <span
                className="absolute flex w-max -translate-x-1/2 items-center justify-center rounded-full whitespace-nowrap"
                style={{
                  left: "39.1667cqw",
                  top: 0,
                  height: "7.2917cqw",
                  paddingInline: "2.4306cqw",
                  backgroundImage:
                    "linear-gradient(rgba(208,111,138,0.25), rgba(208,111,138,0.25)), linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))",
                  color: "#FF758F",
                  fontSize: "3.7266cqw",
                  lineHeight: 1.3,
                  fontWeight: 500,
                }}
              >
                Il corpo si scalda
              </span>
            </div>
            <div>
              <span
                aria-hidden="true"
                className="absolute"
                style={{
                  left: "78.4028cqw",
                  top: "7.6157cqw",
                  width: "0.3042cqw",
                  height: "44.9049cqw",
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, #FFFFFF 0, #FFFFFF 0.6083cqw, transparent 0.6083cqw, transparent 1.2167cqw)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute rounded-full bg-white"
                style={{
                  left: "77.4900cqw",
                  top: "51.4558cqw",
                  width: "2.1296cqw",
                  height: "2.1296cqw",
                  boxShadow: "0 0 1.2269cqw rgba(0,0,0,0.35)",
                }}
              />
              <span
                className="absolute flex w-max -translate-x-1/2 items-center justify-center rounded-full whitespace-nowrap"
                style={{
                  left: "78.4028cqw",
                  top: 0,
                  height: "7.2917cqw",
                  paddingInline: "2.4306cqw",
                  backgroundImage:
                    "linear-gradient(rgba(100,151,243,0.2), rgba(100,151,243,0.2)), linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))",
                  color: "#6497F3",
                  fontSize: "3.7266cqw",
                  lineHeight: 1.3,
                  fontWeight: 500,
                }}
              >
                Il Pod raffredda
              </span>
            </div>
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "11.4815cqw",
                top: "63.1944cqw",
                fontFamily: "var(--font-neue-montreal)",
                fontSize: "3.1056cqw",
                lineHeight: 1.3999701848539057,
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                whiteSpace: "nowrap",
              }}
            >
              W0
            </span>
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "34.5833cqw",
                top: "63.1944cqw",
                fontFamily: "var(--font-neue-montreal)",
                fontSize: "3.1056cqw",
                lineHeight: 1.3999701848539057,
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                whiteSpace: "nowrap",
              }}
            >
              W10
            </span>
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "59.5370cqw",
                top: "63.1944cqw",
                fontFamily: "var(--font-neue-montreal)",
                fontSize: "3.1056cqw",
                lineHeight: 1.3999701848539057,
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                whiteSpace: "nowrap",
              }}
            >
              W20
            </span>
            <span
              aria-hidden="true"
              className="absolute"
              style={{
                left: "84.7917cqw",
                top: "63.1944cqw",
                fontFamily: "var(--font-neue-montreal)",
                fontSize: "3.1056cqw",
                lineHeight: 1.3999701848539057,
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                whiteSpace: "nowrap",
              }}
            >
              W30
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export function AthleteMedia() {
  return (
    <>
      <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
        <source
          media="(max-width: 639px)"
          type="image/avif"
          srcSet="/eight-sleep/homepage-ftlyl-card-athletes-4bcbefde.avif"
        />
        <source
          media="(min-width: 640px)"
          type="image/avif"
          srcSet="/eight-sleep/homepage-ftlyl-card-athletes-ae0d02e7.avif"
        />
        <source type="image/avif" srcSet="/eight-sleep/homepage-ftlyl-card-athletes-ae0d02e7.avif" />
        <img
          className="Img_img__1JKI7"
          src="/eight-sleep/homepage-ftlyl-card-athletes-8214132e.jpg"
          alt="Un tennista a metà servizio"
          loading="lazy"
          style={{ objectFit: "cover", objectPosition: "50% 50%" }}
        />
      </picture>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          width: "71.000%",
          aspectRatio: "172 / 98",
          borderRadius: "0.00% / 0.00%",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: "5.333%",
        }}
      >
        <div className="absolute inset-0">
          <div className="@container __variable_6d3099">
            <div
              className="relative flex w-full flex-col items-center text-white"
              style={{
                gap: "6.0083cqw",
                borderRadius: "4.5062cqw",
                padding: "9.0124cqw",
                background:
                  "radial-gradient(70.1% 57.1% at 50% 0%, rgba(163,182,198,0.25) 0%, rgba(163,182,198,0) 100%), rgba(0, 0, 0, 0.335)",
                backdropFilter: "blur(7.5103cqw)",
                WebkitBackdropFilter: "blur(7.5103cqw)",
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  borderRadius: "inherit",
                  padding: "max(1px, 0.3755cqw)",
                  background:
                    "linear-gradient(180deg, rgb(255 255 255 / 0.14) 0%, rgb(255 255 255 / 0.04) 67.9%, rgb(255 255 255 / 0.06) 100%)",
                  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  maskComposite: "exclude",
                }}
              />
              <p
                className="font-neue-montreal m-0 w-full text-center leading-[1.2] font-medium"
                style={{ fontSize: "5.6327cqw", letterSpacing: "-0.01em" }}
              >
                Il Pod resta più fresco per favorire il recupero mentre dormi.
              </p>
              <div className="flex items-center justify-center">
                <span
                  className="flex flex-col items-center justify-center opacity-50"
                  style={{ gap: "1.5021cqw", paddingInline: "4.5062cqw" }}
                >
                  <span
                    className="font-(family-name:--font-oswald) leading-none font-normal"
                    style={{ fontSize: "9.0124cqw", letterSpacing: "0.04em" }}
                  >
                    20°C
                  </span>
                  <span
                    className="font-neue-montreal leading-[1.1429]"
                    style={{ fontSize: "5.2572cqw", letterSpacing: "0.0526cqw" }}
                  >
                    Attuale
                  </span>
                </span>
                <span
                  className="flex flex-col items-center justify-center"
                  style={{ gap: "1.5021cqw", paddingInline: "4.5062cqw" }}
                >
                  <span
                    className="font-(family-name:--font-oswald) leading-none font-normal"
                    style={{ fontSize: "9.0124cqw", letterSpacing: "0.04em" }}
                  >
                    19°C
                  </span>
                  <span
                    className="font-neue-montreal leading-[1.1429]"
                    style={{ fontSize: "5.2572cqw", letterSpacing: "0.0526cqw" }}
                  >
                    Aggiornato
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function SnoringMedia() {
  return (
    <>
      <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
        <source
          media="(max-width: 639px)"
          type="image/avif"
          srcSet="/eight-sleep/homepage-ftlyl-card-snoring-9eecebb0.avif"
        />
        <source
          media="(min-width: 640px)"
          type="image/avif"
          srcSet="/eight-sleep/homepage-ftlyl-card-snoring-16e1ddec.avif"
        />
        <source type="image/avif" srcSet="/eight-sleep/homepage-ftlyl-card-snoring-16e1ddec.avif" />
        <img
          className="Img_img__1JKI7"
          src="/eight-sleep/homepage-ftlyl-card-snoring-d4595fdd.jpg"
          alt="Una coppia che dorme in una camera buia, uno dei due sulla schiena"
          loading="lazy"
          style={{ objectFit: "cover", objectPosition: "50% 50%" }}
        />
      </picture>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute backdrop-blur-[12px] overflow-hidden"
        style={{
          width: "60.000%",
          aspectRatio: "2816 / 1575",
          borderRadius: "5.68% / 10.16%",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: "5.333%",
        }}
      >
        <picture className={"absolute inset-0 [&>img]:h-full [&>img]:w-full"}>
          <img
            className="Img_img__1JKI7"
            src="/eight-sleep/homepage-explore-snoring-overlay-v2-bd794cab.png"
            alt=""
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </picture>
      </div>
    </>
  );
}
