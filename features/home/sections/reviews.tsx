import { ReviewTrack } from "./review-track";

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative overflow-clip bg-gradient-to-b from-black to-[#1B315F]"
      data-home-section="reviews"
    >
      <div className="relative flex flex-col items-center gap-14 py-16 lg:gap-20 lg:py-28">
        <div
          className="pointer-events-none text-white absolute inset-x-0 top-[19px] hidden h-[361px] opacity-80 lg:block"
          aria-hidden="true"
        >
          <svg
            viewBox="0 27.387 100 49.613"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="sinusoid-fade-0-329-0-908" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0.06" />
              </linearGradient>
            </defs>
            <path
              d="M 0.000,62.858 L 0.417,63.217 L 0.833,63.572 L 1.250,63.924 L 1.667,64.273 L 2.083,64.619 L 2.500,64.962 L 2.917,65.301 L 3.333,65.636 L 3.750,65.968 L 4.167,66.296 L 4.583,66.620 L 5.000,66.941 L 5.417,67.258 L 5.833,67.571 L 6.250,67.879 L 6.667,68.184 L 7.083,68.484 L 7.500,68.781 L 7.917,69.072 L 8.333,69.360 L 8.750,69.643 L 9.167,69.921 L 9.583,70.195 L 10.000,70.465 L 10.417,70.729 L 10.833,70.989 L 11.250,71.244 L 11.667,71.494 L 12.083,71.740 L 12.500,71.980 L 12.917,72.215 L 13.333,72.445 L 13.750,72.670 L 14.167,72.890 L 14.583,73.104 L 15.000,73.313 L 15.417,73.517 L 15.833,73.715 L 16.250,73.908 L 16.667,74.096 L 17.083,74.277 L 17.500,74.454 L 17.917,74.624 L 18.333,74.789 L 18.750,74.949 L 19.167,75.102 L 19.583,75.250 L 20.000,75.392 L 20.417,75.528 L 20.833,75.659 L 21.250,75.783 L 21.667,75.902 L 22.083,76.014 L 22.500,76.121 L 22.917,76.221 L 23.333,76.316 L 23.750,76.405 L 24.167,76.487 L 24.583,76.563 L 25.000,76.634 L 25.417,76.698 L 25.833,76.756 L 26.250,76.808 L 26.667,76.853 L 27.083,76.893 L 27.500,76.926 L 27.917,76.953 L 28.333,76.974 L 28.750,76.989 L 29.167,76.998 L 29.583,77.000 L 30.000,76.996 L 30.417,76.986 L 30.833,76.970 L 31.250,76.947 L 31.667,76.919 L 32.083,76.884 L 32.500,76.843 L 32.917,76.796 L 33.333,76.742 L 33.750,76.683 L 34.167,76.617 L 34.583,76.546 L 35.000,76.468 L 35.417,76.384 L 35.833,76.294 L 36.250,76.198 L 36.667,76.096 L 37.083,75.988 L 37.500,75.874 L 37.917,75.754 L 38.333,75.628 L 38.750,75.497 L 39.167,75.359 L 39.583,75.216 L 40.000,75.066 L 40.417,74.911 L 40.833,74.751 L 41.250,74.584 L 41.667,74.412 L 42.083,74.235 L 42.500,74.051 L 42.917,73.863 L 43.333,73.668 L 43.750,73.469 L 44.167,73.264 L 44.583,73.053 L 45.000,72.838 L 45.417,72.617 L 45.833,72.391 L 46.250,72.159 L 46.667,71.923 L 47.083,71.682 L 47.500,71.435 L 47.917,71.184 L 48.333,70.928 L 48.750,70.667 L 49.167,70.401 L 49.583,70.131 L 50.000,69.855 L 50.417,69.576 L 50.833,69.292 L 51.250,69.003 L 51.667,68.710 L 52.083,68.413 L 52.500,68.112 L 52.917,67.806 L 53.333,67.496 L 53.750,67.183 L 54.167,66.865 L 54.583,66.543 L 55.000,66.218 L 55.417,65.889 L 55.833,65.556 L 56.250,65.220 L 56.667,64.880 L 57.083,64.537 L 57.500,64.191 L 57.917,63.841 L 58.333,63.488 L 58.750,63.132 L 59.167,62.773 L 59.583,62.411 L 60.000,62.046 L 60.417,61.678 L 60.833,61.308 L 61.250,60.935 L 61.667,60.559 L 62.083,60.181 L 62.500,59.801 L 62.917,59.419 L 63.333,59.034 L 63.750,58.647 L 64.167,58.259 L 64.583,57.868 L 65.000,57.476 L 65.417,57.082 L 65.833,56.686 L 66.250,56.289 L 66.667,55.890 L 67.083,55.490 L 67.500,55.088 L 67.917,54.686 L 68.333,54.282 L 68.750,53.878 L 69.167,53.472 L 69.583,53.066 L 70.000,52.659 L 70.417,52.252 L 70.833,51.843 L 71.250,51.435 L 71.667,51.026 L 72.083,50.617 L 72.500,50.208 L 72.917,49.799 L 73.333,49.389 L 73.750,48.980 L 74.167,48.571 L 74.583,48.163 L 75.000,47.755 L 75.417,47.347 L 75.833,46.940 L 76.250,46.534 L 76.667,46.128 L 77.083,45.724 L 77.500,45.320 L 77.917,44.918 L 78.333,44.516 L 78.750,44.116 L 79.167,43.718 L 79.583,43.320 L 80.000,42.925 L 80.417,42.530 L 80.833,42.138 L 81.250,41.747 L 81.667,41.359 L 82.083,40.972 L 82.500,40.587 L 82.917,40.205 L 83.333,39.824 L 83.750,39.447 L 84.167,39.071 L 84.583,38.698 L 85.000,38.328 L 85.417,37.960 L 85.833,37.595 L 86.250,37.233 L 86.667,36.874 L 87.083,36.518 L 87.500,36.165 L 87.917,35.815 L 88.333,35.468 L 88.750,35.125 L 89.167,34.785 L 89.583,34.449 L 90.000,34.116 L 90.417,33.787 L 90.833,33.462 L 91.250,33.140 L 91.667,32.822 L 92.083,32.508 L 92.500,32.199 L 92.917,31.893 L 93.333,31.592 L 93.750,31.294 L 94.167,31.001 L 94.583,30.713 L 95.000,30.429 L 95.417,30.149 L 95.833,29.874 L 96.250,29.603 L 96.667,29.337 L 97.083,29.076 L 97.500,28.820 L 97.917,28.569 L 98.333,28.322 L 98.750,28.081 L 99.167,27.844 L 99.583,27.613 L 100.000,27.387"
              fill="none"
              stroke="url(#sinusoid-fade-0-329-0-908)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span
            className="absolute mt-px size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-55"
            style={{ left: "16.753%", top: "94.223%" }}
          />
          <span
            className="absolute mt-px size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-55"
            style={{ left: "31.434%", top: "99.870%" }}
          />
          <span
            className="absolute mt-px size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-55"
            style={{ left: "46.287%", top: "90.202%" }}
          />
          <span
            className="absolute mt-px size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-55"
            style={{ left: "61.313%", top: "67.506%" }}
          />
          <span
            className="absolute mt-px size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-55"
            style={{ left: "74.611%", top: "41.821%" }}
          />
          <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "89.292%", top: "14.708%" }}>
            <span className="block size-[7px] rounded-full bg-current opacity-70" />
            <span className="font-plex-mono absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[12px] top-full mt-3 text-white/50">
              12:00
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 text-center relative px-5">
          <div className="flex flex-col items-center gap-3">
            <span className="__className_3ab0fa text-[56px] lg:text-[72px] leading-none tracking-[0.1379px] text-white">
              <span className="block">4,5</span>
            </span>
            <div className="flex flex-col items-center gap-3">
              <div className="flex gap-[6.74px]">
                {[1, 2, 3, 4].map((star) => (
                  <span className="inline-flex" key={star}>
                    <svg viewBox="0 0 34.5284 32.6104" className="h-[19.09px] w-[20.21px] shrink-0" aria-hidden="true">
                      <path
                        d="M23.1328 10.0059L34.5283 12.4561L26.7598 21.0898L27.9346 32.6104L17.2646 27.9414L6.59473 32.6104L7.76855 21.0898L0 12.4561L11.3955 10.0059L17.2646 0L23.1328 10.0059Z"
                        fill="white"
                      />
                    </svg>
                  </span>
                ))}
                <span className="inline-flex">
                  <svg viewBox="0 0 34.5284 32.6104" className="h-[19.09px] w-[20.21px] shrink-0" aria-hidden="true">
                    <path
                      d="M17.2642 0L23.1326 10.0054L34.5284 12.456L26.7595 21.0902L27.9341 32.6102L17.2642 27.941L6.59434 32.6102L7.7689 21.0902L0 12.456L11.3958 10.0054L17.2642 0Z"
                      fill="transparent"
                    />
                    <path
                      d="M6.59434 32.6102L17.2642 27.941V0L11.3958 10.0054L0 12.456L7.76889 21.0902L6.59434 32.6102Z"
                      fill="white"
                    />
                  </svg>
                </span>
              </div>
              <p className="tracking-[0.18px] text-[18px] leading-[24px] lg:text-[22px] lg:leading-[28px] text-white">
                <span className="block">Oltre 40.000 recensioni</span>
              </p>
            </div>
          </div>
          <h2 className="type_base Type_headline2__uHL7C max-w-[626px] text-white" style={{ margin: 0 }}>
            <span className="block">Oltre un milione di notti di sonno migliorate, e non finisce qui</span>
          </h2>
          <a
            id="pod5-homepage-2026-reviews-cta"
            className="Button_base__NYfuD Button_white__eeaTy !min-w-max !px-8 !py-0 !h-[57px]"
            role="link"
            href="https://www.eightsleep.com/it/wall-of-love?filter=five-star-reviews"
            data-cta="home_reviews_pod5-homepage-2026-reviews-cta"
          >
            <span style={{ opacity: 1 }} className="Button_button_span__owTS_">
              <span className="flex items-center gap-1.5">Leggi altre recensioni</span>
            </span>
          </a>
        </div>
        <div className="w-full lg:flex lg:justify-center lg:overflow-x-clip">
          <div
            className="home-review-window scrollbar-hidden overflow-x-auto overscroll-x-contain"
            style={{ overflowAnchor: "none" }}
          >
            <div className="w-max will-change-transform">
              <ReviewTrack />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
