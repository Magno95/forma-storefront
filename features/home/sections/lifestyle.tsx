import { LifestylePicker } from "./lifestyle-picker";
import { AthleteMedia, CouplesMedia, LifestyleProfiles, SnoringMedia, WomensMedia } from "./lifestyle-visuals";

const profiles = [
  {
    id: "couples",
    label: "Coppie",
    cta: "home_lifestyle_couples",
    title: "Pensato per le coppie",
    description: (
      <p className="font-neue-montreal text-[16px] leading-[22.4px] text-[#4d4d4d]" style={{ margin: 0 }}>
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
    ),
    media: <CouplesMedia />,
  },
  {
    id: "women",
    label: "Donne",
    cta: "home_lifestyle_women",
    title: "Pensato per le donne",
    description: (
      <p className="font-neue-montreal text-[16px] leading-[22.4px] text-[#4d4d4d]" style={{ margin: 0 }}>
        Dal raffreddamento rapido durante le vampate ai cambiamenti graduali della gravidanza, il Pod segue il tuo corpo
        passo dopo passo.
        <sup
          className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
          data-footnote-order="0"
          data-footnote-symbol="◊"
        >
          ◊
        </sup>
      </p>
    ),
    media: <WomensMedia />,
  },
  {
    id: "athletes",
    label: "Atleti",
    cta: "home_lifestyle_athletes",
    title: "Pensato per gli atleti",
    description: (
      <p className="font-neue-montreal text-[16px] leading-[22.4px] text-[#4d4d4d]" style={{ margin: 0 }}>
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
    ),
    media: <AthleteMedia />,
  },
  {
    id: "snoring",
    label: "Russare",
    cta: "home_lifestyle_snoring",
    title: "Pensato per notti più tranquille",
    description: (
      <p className="font-neue-montreal text-[16px] leading-[22.4px] text-[#4d4d4d]" style={{ margin: 0 }}>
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
    ),
    media: <SnoringMedia />,
  },
];

export function LifestyleSection() {
  return (
    <section
      id="for-the-life-you-live"
      className="bg-gradient-to-b from-[#F6F6F6] from-[42.75%] to-white"
      data-home-section="lifestyle"
    >
      <div className="px-5 py-16 lg:px-16 lg:py-28">
        <div className="max-w-360 mx-auto w-full">
          <header className="mx-auto flex w-full max-w-[617px] flex-col items-center gap-4 text-center">
            <h2 className="type_base Type_headline2__uHL7C text-[#151514]" style={{ margin: 0 }}>
              <span className="block">Fatto per la vita che fai</span>
            </h2>
            <p className="type_base Type_body1__rMtpF max-w-[425px] text-[#151514]" style={{ margin: 0 }}>
              <span className="block">
                Dagli allenamenti duri alle giornate lente, dalla gravidanza alla menopausa, il Pod si adatta e ti porta
                nel sonno profondo.
              </span>
            </p>
          </header>
          <div className="mt-10 flex flex-col gap-10 lg:mt-8 lg:gap-20">
            <LifestylePicker profiles={profiles} />
            <LifestyleProfiles />
            <div className="flex justify-center">
              <a
                id="home-2026-explore-more-ways"
                className="Button_base__NYfuD Button_dark__hONrt !h-[52px] !min-w-max !px-8 !py-0"
                role="link"
                href="https://www.eightsleep.com/it/pod-cover/"
                data-cta="home_lifestyle_home-2026-explore-more-ways"
              >
                <span style={{ opacity: 1 }} className="Button_button_span__owTS_">
                  Scopri come funziona
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
