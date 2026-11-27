import { DeferredVideo } from "../deferred-video";
import { FeaturePicker } from "./feature-picker";

const features = [
  {
    id: "temperature",
    label: "Raffredda e riscalda",
    cta: "home_features_temperature",
    media: (
      <>
        <picture className="block absolute inset-0 h-full w-full">
          <source
            media="(max-width: 599px)"
            type="image/avif"
            srcSet="/eight-sleep/pod6-home-new-to-pod6-thermal-engine-007341d4_poster-db54ccff.avif"
          />
          <source
            media="(min-width: 600px) and (max-width: 1023px)"
            type="image/avif"
            srcSet="/eight-sleep/pod6-home-new-to-pod6-thermal-engine-8f7e0293_poster-8c01dad5.avif"
          />
          <source
            media="(min-width: 1024px)"
            type="image/avif"
            srcSet="/eight-sleep/pod6-home-new-to-pod6-thermal-engine-6e2b4af6_poster-dec788f1.avif"
          />
          <img
            src="/eight-sleep/pod6-home-new-to-pod6-thermal-engine-6e2b4af6_poster-1a3884e4.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full"
            style={{ objectFit: "cover" }}
          />
        </picture>
        <DeferredVideo
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="none"
          muted
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectFit: "cover" }}
          src="/eight-sleep/pod6-home-new-to-pod6-thermal-engine-6e2b4af6_vp9.webm"
        />
      </>
    ),
    description: (
      <div className="flex flex-col gap-5">
        <h3 className="font-neue-montreal text-[22px] leading-[24px] font-medium tracking-[0.18px] text-pretty text-[#151514] md:text-[24px] md:leading-[30px] md:tracking-[0.28px] lg:text-[22px] lg:leading-[24px] lg:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 1, top: "0px" }}>
            Il tuo lato, la tua temperatura. Il suo lato, la sua.
          </span>
        </h3>
        <p className="font-neue-montreal text-[15px] leading-[19.6px] font-normal tracking-[0.014px] text-[#3f3e3d] md:text-[18px] md:leading-[24px] md:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 1, top: "0px" }}>
            Imposta il tuo lato del letto alla temperatura ideale, da 12°C a 43°C.
          </span>
        </p>
      </div>
    ),
  },
  {
    id: "health",
    label: "Monitora sonno e salute",
    cta: "home_features_health",
    media: (
      <>
        <picture className="block absolute inset-0 h-full w-full lg:origin-[50%_88.4%] lg:scale-[1.25]">
          <source
            media="(max-width: 1023px)"
            type="image/avif"
            srcSet="/eight-sleep/pod6-home-new-to-pod6-cover-sensors-1ba3d563_poster-7913aafa.avif"
          />
          <source
            media="(min-width: 1024px)"
            type="image/avif"
            srcSet="/eight-sleep/pod6-home-new-to-pod6-cover-sensors-d60a549e_poster-04c19a40.avif"
          />
          <img
            src="/eight-sleep/pod6-home-new-to-pod6-cover-sensors-d60a549e_poster-d288e730.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full"
            style={{ objectFit: "cover" }}
          />
        </picture>
        <DeferredVideo
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="none"
          muted
          className="absolute inset-0 h-full w-full object-cover lg:origin-[50%_88.4%] lg:scale-[1.25]"
          style={{ objectFit: "cover" }}
          src="/eight-sleep/pod6-home-new-to-pod6-cover-sensors-d60a549e_vp9.webm"
        />
      </>
    ),
    description: (
      <div className="flex flex-col gap-5">
        <h3 className="font-neue-montreal text-[22px] leading-[24px] font-medium tracking-[0.18px] text-pretty text-[#151514] md:text-[24px] md:leading-[30px] md:tracking-[0.28px] lg:text-[22px] lg:leading-[24px] lg:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>Scopri come hai dormito davvero</span>
        </h3>
        <p className="font-neue-montreal text-[15px] leading-[19.6px] font-normal tracking-[0.014px] text-[#3f3e3d] md:text-[18px] md:leading-[24px] md:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>
            Ogni notte il Pod monitora frequenza cardiaca, HRV, frequenza respiratoria, fasi del sonno e molto altro.
          </span>
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>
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
    ),
  },
  {
    id: "autopilot",
    label: "Si regola da solo",
    cta: "home_features_autopilot",
    media: (
      <>
        <picture className="block absolute inset-0 h-full w-full">
          <source
            media="(max-width: 1023px)"
            type="image/avif"
            srcSet="/eight-sleep/pod6-shop-solo-thermal-cold-c60014f8_poster-87c91488.avif"
          />
          <source
            media="(min-width: 1024px)"
            type="image/avif"
            srcSet="/eight-sleep/pod6-shop-solo-thermal-cold-568a6634_poster-c2e363d4.avif"
          />
          <img
            src="/eight-sleep/pod6-shop-solo-thermal-cold-568a6634_poster-7f78e9b8.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full"
            style={{ objectFit: "cover" }}
          />
        </picture>
        <DeferredVideo
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="none"
          muted
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectFit: "cover" }}
          src="/eight-sleep/pod6-shop-solo-thermal-cold-568a6634_vp9.webm"
        />
      </>
    ),
    description: (
      <div className="flex flex-col gap-5">
        <h3 className="font-neue-montreal text-[22px] leading-[24px] font-medium tracking-[0.18px] text-pretty text-[#151514] md:text-[24px] md:leading-[30px] md:tracking-[0.28px] lg:text-[22px] lg:leading-[24px] lg:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>Decine di microregolazioni a notte</span>
        </h3>
        <p className="font-neue-montreal text-[15px] leading-[19.6px] font-normal tracking-[0.014px] text-[#3f3e3d] md:text-[18px] md:leading-[24px] md:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>
            Mentre dormi, il Pod adatta la temperatura per favorire il sonno profondo e il recupero.
          </span>
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>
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
    ),
  },
  {
    id: "snoring",
    label: "Riduce il russare",
    cta: "home_features_snoring",
    media: (
      <>
        <picture className={"block absolute inset-0 h-full w-full object-[80%_50%] [&>img]:object-[80%_50%]"}>
          <source
            media="(max-width: 1023px)"
            type="image/avif"
            srcSet="/eight-sleep/hiw-2026-snoring-back-pressure-v3-2bac1dbc_poster-dead9901.avif"
          />
          <source
            media="(min-width: 1024px)"
            type="image/avif"
            srcSet="/eight-sleep/hiw-2026-snoring-back-pressure-v3-e8772693_poster-6ad1ca6d.avif"
          />
          <img
            src="/eight-sleep/hiw-2026-snoring-back-pressure-v3-e8772693_poster-15363a4d.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full"
            style={{ objectFit: "cover" }}
          />
        </picture>
        <DeferredVideo
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="none"
          muted
          className={"absolute inset-0 h-full w-full object-cover object-[80%_50%] [&>img]:object-[80%_50%]"}
          style={{ objectFit: "cover" }}
          src="/eight-sleep/hiw-2026-snoring-back-pressure-v3-e8772693_vp9.webm"
        />
      </>
    ),
    description: (
      <div className="flex flex-col gap-5">
        <h3 className="font-neue-montreal text-[22px] leading-[24px] font-medium tracking-[0.18px] text-pretty text-[#151514] md:text-[24px] md:leading-[30px] md:tracking-[0.28px] lg:text-[22px] lg:leading-[24px] lg:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>Rileva e riduci il russare con la Base</span>
        </h3>
        <p className="font-neue-montreal text-[15px] leading-[19.6px] font-normal tracking-[0.014px] text-[#3f3e3d] md:text-[18px] md:leading-[24px] md:tracking-[0.18px]">
          <span style={{ position: "relative", opacity: 0, top: "9px" }}>
            Il Pod rileva il russare dalle vibrazioni nella Cover e ti solleva la testa con l'accessorio Base.
          </span>
        </p>
      </div>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-white min-h-[min(800px,80svh)] max-h-80svh" data-home-section="features">
      <FeaturePicker features={features} />
    </section>
  );
}
