export function ClosingSection() {
  return (
    <section className="bg-black" data-home-section="closing">
      <div className="relative h-[560px] w-full overflow-hidden [container-type:size] lg:h-[max(clamp(480px,calc(100svh-112px),899px),min(calc(100svh-112px),calc(100vw/1.7)))]">
        <picture
          className={
            "absolute inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-bottom lg:[&>img]:object-center [@container(min-aspect-ratio:11/5)]:hidden"
          }
        >
          <source
            media="(max-width: 639px)"
            type="image/avif"
            srcSet="/eight-sleep/pod-6-bfcm-black-friday-closing-hub-glossy-table-c1f1a5dd.avif"
          />
          <source
            media="(min-width: 1024px)"
            type="image/avif"
            srcSet="/eight-sleep/pod-6-bfcm-black-friday-closing-hub-glossy-table-c01d17b6.avif"
          />
          <source
            media="(min-width: 640px)"
            type="image/avif"
            srcSet="/eight-sleep/pod-6-bfcm-black-friday-closing-hub-glossy-table-087c6768.avif"
          />
          <source
            type="image/avif"
            srcSet="/eight-sleep/pod-6-bfcm-black-friday-closing-hub-glossy-table-c1585be0.avif"
          />
          <img
            className="Img_img__1JKI7"
            src="/eight-sleep/pod-6-bfcm-black-friday-closing-hub-glossy-table-9ea4b2c4.png"
            alt="Una coppia in una camera da letto illuminata dal sole: una persona seduta sul bordo del letto, l'altra distesa su una poltrona, con il Pod Hub a terra accanto al comodino"
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </picture>
        <picture
          className={
            "absolute inset-0 hidden [&>img]:h-full [&>img]:w-full [@container(min-aspect-ratio:11/5)]:block [&>img]:object-center [@container(min-aspect-ratio:21/5)]:left-auto [@container(min-aspect-ratio:21/5)]:w-[420cqh] [@container(min-aspect-ratio:21/5)]:[mask-image:linear-gradient(90deg,transparent_0%,#000_12%)]"
          }
        >
          <source
            type="image/avif"
            srcSet="/eight-sleep/pod-6-bfcm-black-friday-closing-hub-glossy-table-089129ee.avif"
          />
          <img
            className="Img_img__1JKI7"
            src="/eight-sleep/pod-6-bfcm-black-friday-closing-hub-glossy-table-901c9f2a.png"
            alt="Una coppia in una camera da letto illuminata dal sole: una persona seduta sul bordo del letto, l'altra distesa su una poltrona, con il Pod Hub a terra accanto al comodino"
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.6)_45%,rgba(0,0,0,0.3)_65%,rgba(0,0,0,0.3)_100%)] sm:bg-[linear-gradient(90deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.6)_38%,rgba(0,0,0,0.15)_58%,rgba(0,0,0,0.15)_100%)]"
        />
        <div className="relative mx-auto flex w-full max-w-[450px] flex-col items-center gap-4 px-5 text-center pt-16 sm:absolute sm:inset-y-0 sm:mx-0 sm:w-[36%] sm:max-w-none sm:items-start sm:px-0 sm:text-left sm:left-[4%] sm:justify-center sm:pt-0 lg:left-[max(4%,calc((100%-1440px)/2))] lg:gap-[38px] lg:pt-0">
          <div className={"flex flex-col items-center text-[#f0f0f0] [&>*]:m-0! sm:items-start"}>
            <h2
              className={
                "type_base Type_headline2__uHL7C leading-10! tracking-[0.4px]! lg:leading-[60px]! lg:tracking-[0.56px]! font-bethany-prospecting! bethany-baseline-shim font-normal! max-lg:leading-[1.15]! text-pretty lg:whitespace-normal max-sm:text-balance sm:[&:not(:has([data-member-closing]))]:w-min [&:not(:has([data-member-closing]))]:uppercase [&:not(:has([data-member-closing]))]:text-[min(10vw,40px)]! sm:[&:not(:has([data-member-closing]))]:text-[min(8vw,60px)]! lg:[&:not(:has([data-member-closing]))]:text-[min(5.5vw,96px)]! [&:not(:has([data-member-closing]))]:leading-[1.15]! [&:not(:has([data-member-closing]))]:tracking-normal! [&_[data-member-closing]]:sm:mx-0"
              }
            >
              Scopri il Black Friday
            </h2>
            <p
              className={
                "type_base Type_body1__rMtpF font-medium! text-pretty lg:text-wrap lg:max-w-[440px] lg:whitespace-normal sm:[&>span]:mx-0"
              }
            >
              Risparmia con i nostri saldi più grandi dell'anno.
            </p>
          </div>
          <a
            id="pod-6-home-cta-shop"
            className="Button_base__NYfuD Button_white__eeaTy"
            role="link"
            href="/it/pod"
            data-cta="home_closing_cta-shop"
          >
            <span style={{ opacity: 1 }} className="Button_button_span__owTS_">
              Fino a 700 € di sconto
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
