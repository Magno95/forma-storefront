import type { CSSProperties } from "react";
import { ConsentPreferencesButton } from "@/features/privacy/consent";
import { HomeMenuTrigger } from "../home-dialogs";

export function FooterSection() {
  return (
    <footer className="Footer_footer__JauHh" id="footer" tabIndex={-1} data-home-section="footer">
      <a
        className="skip-main"
        href="#header"
        aria-label="Collegamento di ancoraggio all'intestazione"
        data-cta="home_footer_0"
      >
        Intestazione
      </a>
      <a
        className="skip-main"
        href="#main"
        aria-label="Collegamento di ancoraggio al contenuto principale"
        data-cta="home_footer_1"
      >
        Contenuto principale
      </a>
      <div className="Footer_logo_container__mpO3a">
        <div className="Footer_logo__29Sk0">
          <svg
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
            width={32}
            height={32}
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
        </div>
        <h2 className="vh">Eight Sleep</h2>
        <div className="Footer_payment_methods__ER_6I">
          <div className={"flex min-w-0 items-center gap-[inherit] [&>*]:min-w-0 [&_img]:max-w-full"}>
            <span className="flex aspect-[186/111] h-auto w-[calc(2.5rem*186/111)] items-center justify-center rounded-[5px] bg-white max-md:w-[calc(2rem*186/111)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 42 9"
                className="h-auto w-[56%]"
                role="img"
                aria-label="Klarna"
                focusable="false"
              >
                <path
                  fill="black"
                  d="M7.9 0H5.916a5.07 5.07 0 01-2.051 4.094l-.786.588L6.12 8.835h2.506l-2.802-3.82A7.023 7.023 0 007.901 0zM.803 8.834h2.033V0H.803v8.834zM9.217 8.831h1.914V.001H9.217v8.83zM27.923 2.56c-.73 0-1.421.227-1.883.845v-.681H24.22v6.107h1.843v-3.21c0-.93.622-1.385 1.372-1.385.805 0 1.266.48 1.266 1.37v3.225h1.827V4.944c0-1.42-1.13-2.387-2.604-2.387v.003zM15.253 7.35a1.616 1.616 0 01-1.656-1.572 1.659 1.659 0 013.314 0 1.616 1.616 0 01-1.658 1.571zm1.663-4.626v.39A3.222 3.222 0 1015.104 9a3.192 3.192 0 001.812-.55v.39h1.83V2.723h-1.83zM21.573 3.52v-.796h-1.872v6.107h1.876v-2.85c0-.964 1.042-1.481 1.767-1.481h.02V2.724c-.741 0-1.424.318-1.79.796zM34.544 7.35a1.616 1.616 0 01-1.656-1.572 1.66 1.66 0 013.314 0 1.615 1.615 0 01-1.658 1.571zm1.665-4.626v.39a3.223 3.223 0 100 5.327v.39h1.828V2.724H36.21zM39.979 6.665a1.15 1.15 0 10-.003 2.298 1.15 1.15 0 00.003-2.298z"
                />
              </svg>
            </span>
            <span className="flex aspect-[186/111] h-auto w-[calc(2.5rem*186/111)] items-center justify-center rounded-[5px] bg-white max-md:w-[calc(2rem*186/111)]">
              <svg
                viewBox="0 0 173 47"
                xmlns="http://www.w3.org/2000/svg"
                className="h-auto w-[62%]"
                role="img"
                aria-label="PayPal"
              >
                <path
                  fill="#2790c3"
                  fillRule="evenodd"
                  d="M 118.421814 13.432121 C 117.684845 18.272728 113.987885 18.272728 110.412125 18.272728 L 108.377579 18.272728 L 109.804855 9.235153 C 109.890915 8.689091 110.361816 8.286667 110.915146 8.286667 L 111.847885 8.286667 C 114.281219 8.286667 116.580612 8.286667 117.766068 9.673332 C 118.475159 10.503029 118.689697 11.732727 118.421814 13.432121 L 118.421814 13.432121 Z M 116.865448 0.803635 L 103.380005 0.803635 C 102.458176 0.803635 101.67334 1.474545 101.529694 2.385452 L 96.076965 36.963032 C 95.969086 37.644848 96.496368 38.261818 97.187271 38.261818 L 104.106064 38.261818 C 104.751511 38.261818 105.301208 37.792122 105.401215 37.154545 L 106.947876 27.352119 C 107.091522 26.441212 107.876358 25.770302 108.798187 25.770302 L 113.06546 25.770302 C 121.947876 25.770302 127.073944 21.471516 128.41394 12.952122 C 129.016968 9.226059 128.438187 6.29818 126.693329 4.248486 C 124.775757 1.995152 121.376968 0.803635 116.865448 0.803635 L 116.865448 0.803635 Z"
                />
                <path
                  fill="#27346a"
                  fillRule="evenodd"
                  d="M 22.241821 13.432121 C 21.504852 18.272728 17.807877 18.272728 14.232727 18.272728 L 12.198181 18.272728 L 13.624847 9.235153 C 13.711517 8.689091 14.182426 8.286667 14.735153 8.286667 L 15.667877 8.286667 C 18.101822 8.286667 20.401215 8.286667 21.58606 9.673332 C 22.295761 10.503029 22.5103 11.732727 22.241821 13.432121 L 22.241821 13.432121 Z M 20.686058 0.803635 L 7.200607 0.803635 C 6.278786 0.803635 5.493942 1.474545 5.350304 2.385452 L -0.103027 36.963032 C -0.210304 37.644848 0.316971 38.261818 1.007271 38.261818 L 7.44606 38.261818 C 8.367882 38.261818 9.153336 37.590908 9.296967 36.680607 L 10.768486 27.352119 C 10.911514 26.441212 11.696968 25.770302 12.61879 25.770302 L 16.886063 25.770302 C 25.767876 25.770302 30.894547 21.471516 32.234543 12.952122 C 32.837578 9.226059 32.258789 6.29818 30.513939 4.248486 C 28.595757 1.995152 25.196968 0.803635 20.686058 0.803635 L 20.686058 0.803635 Z"
                />
                <path
                  fill="#27346a"
                  fillRule="evenodd"
                  d="M 51.992119 25.845455 C 51.368484 29.535152 48.439392 32.012119 44.703636 32.012119 C 42.83091 32.012119 41.331512 31.409698 40.367882 30.269093 C 39.412727 29.138184 39.053329 27.527271 39.355759 25.733334 C 39.937576 22.076969 42.91333 19.52 46.592117 19.52 C 48.426064 19.52 49.914543 20.128487 50.897575 21.279392 C 51.886665 22.438789 52.275154 24.060608 51.992119 25.845455 L 51.992119 25.845455 Z M 60.990906 13.277576 L 54.533936 13.277576 C 53.980606 13.277576 53.509697 13.679394 53.423637 14.226669 L 53.139397 16.032122 L 52.687881 15.377575 C 51.289696 13.347878 48.173332 12.669697 45.061211 12.669697 C 37.927277 12.669697 31.833336 18.075758 30.64727 25.65818 C 30.029694 29.440605 30.906059 33.055153 33.050911 35.578182 C 35.02121 37.896362 37.833336 38.861214 41.18364 38.861214 C 46.933937 38.861214 50.123032 35.167274 50.123032 35.167274 L 49.834541 36.961819 C 49.726669 37.644241 50.253937 38.261818 50.944847 38.261818 L 56.759995 38.261818 C 57.681824 38.261818 58.46666 37.591515 58.610306 36.680607 L 62.101212 14.576363 C 62.209091 13.89394 61.681824 13.277576 60.990906 13.277576 L 60.990906 13.277576 Z"
                />
                <path
                  fill="#2790c3"
                  fillRule="evenodd"
                  d="M 148.171509 25.845455 C 147.547882 29.535152 144.6194 32.012119 140.883636 32.012119 C 139.0103 32.012119 137.51152 31.409698 136.547272 30.269093 C 135.592117 29.138184 135.232727 27.527271 135.535751 25.733334 C 136.116974 22.076969 139.092728 19.52 142.772125 19.52 C 144.605453 19.52 146.094543 20.128487 147.076965 21.279392 C 148.066055 22.438789 148.454544 24.060608 148.171509 25.845455 L 148.171509 25.845455 Z M 157.170303 13.277576 L 150.713333 13.277576 C 150.160004 13.277576 149.689087 13.679394 149.603027 14.226669 L 149.318787 16.032122 L 148.867874 15.377575 C 147.469086 13.347878 144.352722 12.669697 141.240601 12.669697 C 134.107269 12.669697 128.012726 18.075758 126.82666 25.65818 C 126.209702 29.440605 127.08606 33.055153 129.230301 35.578182 C 131.201218 37.896362 134.012726 38.861214 137.363037 38.861214 C 143.113327 38.861214 146.302429 35.167274 146.302429 35.167274 L 146.014542 36.961819 C 145.906067 37.644241 146.433334 38.261818 147.124847 38.261818 L 152.939392 38.261818 C 153.861206 38.261818 154.646057 37.591515 154.790298 36.680607 L 158.280609 14.576363 C 158.388489 13.89394 157.861206 13.277576 157.170303 13.277576 L 157.170303 13.277576 Z"
                />
                <mask id="pp-wordmark-mask-y" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                  <image
                    x="62"
                    y="10"
                    width={37}
                    height={38}
                    href="data:image/png;base64, iVBORw0KGgoAAAANSUhEUgAAACUAAAAmCAAAAABmYQ1xAAAAOGVYSWZNTQAqAAAACAABh2kABAAAAAEAAAAaAAAAAAACoAIABAAAAAEAAAAloAMABAAAAAEAAAAmAAAAAPSgWeUAAAApSURBVDgRY/zPQARgIkINA8OoKlgwjYbEaEjAQgBGj6aJ0ZCAhQBpNAB5ZwFJL/BN7AAAAABJRU5ErkJggg=="
                  />
                </mask>
                <path
                  fill="#27346a"
                  fillRule="evenodd"
                  mask="url(#pp-wordmark-mask-y)"
                  d="M 95.381821 13.277576 L 88.89151 13.277576 C 88.270905 13.277576 87.690308 13.585457 87.341812 14.098785 L 78.389084 27.284847 L 74.594543 14.613937 C 74.357574 13.821213 73.627884 13.277576 72.800003 13.277576 L 66.419998 13.277576 C 65.649704 13.277576 65.107269 14.035152 65.355759 14.764244 L 72.502426 35.741211 L 65.780609 45.226059 C 65.252731 45.970303 65.785461 47 66.697571 47 L 73.181824 47 C 73.796371 47 74.371521 46.698788 74.721817 46.193333 L 96.306061 15.042423 C 96.822418 14.29697 96.289093 13.277576 95.381821 13.277576"
                />
                <mask id="pp-wordmark-mask-l" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                  <image
                    x="158"
                    y="-3"
                    width={16}
                    height={45}
                    href="data:image/png;base64, iVBORw0KGgoAAAANSUhEUgAAABAAAAAtCAAAAACCfLTOAAAAOGVYSWZNTQAqAAAACAABh2kABAAAAAEAAAAaAAAAAAACoAIABAAAAAEAAAAQoAMABAAAAAEAAAAtAAAAAE4sL/8AAAAcSURBVCgVY/zPgALsmVC4QM6oAGqIjIbHsAkPADsJAZh8c5qMAAAAAElFTkSuQmCC"
                  />
                </mask>
                <path
                  fill="#2790c3"
                  fillRule="evenodd"
                  mask="url(#pp-wordmark-mask-l)"
                  d="M 164.781219 1.753334 L 159.246674 36.963032 C 159.139389 37.645454 159.666672 38.261818 160.356964 38.261818 L 165.92363 38.261818 C 166.845459 38.261818 167.63031 37.590908 167.773941 36.680607 L 173.230911 2.103031 C 173.338791 1.420605 172.811508 0.803635 172.120605 0.803635 L 165.89151 0.803635 C 165.338181 0.803635 164.867279 1.206665 164.781219 1.753334"
                />
              </svg>
            </span>
            <picture>
              <img
                className="Img_img__1JKI7"
                alt="Apple Pay"
                loading="lazy"
                src="/eight-sleep/Apple_Pay_h4mcjb-a15dcd11.png"
                style={{ objectFit: "contain" }}
              />
            </picture>
            <picture>
              <img
                className="Img_img__1JKI7"
                alt="Google Pay"
                loading="lazy"
                src="/eight-sleep/Google_Pay_gas8ut-62f8f871.png"
                style={{ objectFit: "contain" }}
              />
            </picture>
          </div>
          <div className="flex items-center gap-[inherit]">
            <picture>
              <img
                className="Img_img__1JKI7"
                alt="Visa"
                loading="lazy"
                src="/eight-sleep/Visa_xmpwjr-fa79ece6.png"
                style={{ objectFit: "contain" }}
              />
            </picture>
            <picture>
              <img
                className="Img_img__1JKI7"
                alt="Mastercard"
                loading="lazy"
                src="/eight-sleep/Mastercard_mkcw58-61e5353e.png"
                style={{ objectFit: "contain" }}
              />
            </picture>
            <picture>
              <img
                className="Img_img__1JKI7"
                alt="Amex"
                loading="lazy"
                src="/eight-sleep/Amex_t1w6os-03dcaf6b.png"
                style={{ objectFit: "contain" }}
              />
            </picture>
          </div>
        </div>
      </div>
      <div className="Footer_country_picker_container__3VRDm">
        <HomeMenuTrigger
          className="cursor-pointer flex items-center gap-1 text-white"
          aria-label="Cambia regione"
          data-cta="home_footer_region"
          menu="region"
        >
          <img
            alt="Bandiera Italy"
            loading="lazy"
            width={21}
            height={15}
            decoding="async"
            className="rounded-[2px]"
            src="/eight-sleep/it-919398e6-450107c0.svg"
            style={{ color: "transparent" }}
          />
          <span style={{ transform: "rotate(180deg)" }}>
            <svg width={16} height={16} viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.40751 10.1757L3.8248 10.5927C3.92357 10.6914 4.08371 10.6914 4.18249 10.5927L8.00008 6.78669L11.8177 10.5927C11.9165 10.6914 12.0766 10.6914 12.1754 10.5927L12.5927 10.1757C12.6914 10.077 12.6914 9.91693 12.5927 9.81821L8.17891 5.4074C8.08015 5.3087 7.92001 5.3087 7.82122 5.4074L3.40748 9.81821C3.30872 9.91693 3.30872 10.077 3.40751 10.1757Z" />
            </svg>
          </span>
        </HomeMenuTrigger>
      </div>
      <div className="Footer_inner__eCBZv">
        <div>
          <h3 className="Footer_email_header__PyJRI">
            Unisciti a chi ama lo Sleep Fitness
            <br />
            <span>
              Se la tecnologia del sonno ti appassiona, iscriviti per rimanere aggiornato sulle ultime novità.
            </span>
          </h3>
          <div className="Footer_input_container__k5duz">
            <a href="https://www.eightsleep.com/it/#footer" data-cta="home_footer_2">
              Iscriviti sul sito Eight Sleep ↗
            </a>
          </div>
        </div>
        <ul className="Footer_footer_list__TIIZt">
          <li className="Footer_list_item__uEfNi">
            <div className="Footer_expand_controls__oNg7_">
              <input aria-controls="blogul" className="vh" id="blog" type="checkbox" name="blog" />
              <label htmlFor="blog" className="Footer_checkbox_label__nAOJZ">
                <h3>Blog</h3>
                <span className="Footer_plus_minus_toggle__HFurj">
                  <div className="Footer_line__ySd5H" style={{ transform: "rotate(90deg)" }} />
                  <div className="Footer_line__ySd5H" />
                </span>
              </label>
            </div>
            <h3 className="Footer_desktop_header__rIHcm">Blog</h3>
            <ul className="Footer_sublist__o0Kiy " id="blogul" style={{ "--height": "0" } as CSSProperties}>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/blog/sleep/" data-cta="home_footer_3">
                  <p className="type_base Type_body1__rMtpF">Sonno</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/blog/fitness/" data-cta="home_footer_4">
                  <p className="type_base Type_body1__rMtpF">Fitness</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/blog/wellness/" data-cta="home_footer_5">
                  <p className="type_base Type_body1__rMtpF">Benessere</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/blog/science/" data-cta="home_footer_6">
                  <p className="type_base Type_body1__rMtpF">Scienza</p>
                </a>
              </li>
            </ul>
          </li>
          <li className="Footer_list_item__uEfNi">
            <div className="Footer_expand_controls__oNg7_">
              <input aria-controls="aziendaul" className="vh" id="azienda" type="checkbox" name="azienda" />
              <label htmlFor="azienda" className="Footer_checkbox_label__nAOJZ">
                <h3>Azienda</h3>
                <span className="Footer_plus_minus_toggle__HFurj">
                  <div className="Footer_line__ySd5H" style={{ transform: "rotate(90deg)" }} />
                  <div className="Footer_line__ySd5H" />
                </span>
              </label>
            </div>
            <h3 className="Footer_desktop_header__rIHcm">Azienda</h3>
            <ul className="Footer_sublist__o0Kiy " id="aziendaul" style={{ "--height": "0" } as CSSProperties}>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/careers/" data-cta="home_footer_7">
                  <p className="type_base Type_body1__rMtpF">Carriere</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/press" data-cta="home_footer_8">
                  <p className="type_base Type_body1__rMtpF">Stampa</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/athletes" data-cta="home_footer_9">
                  <p className="type_base Type_body1__rMtpF">Atleti</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/hot-flash" data-cta="home_footer_10">
                  <p className="type_base Type_body1__rMtpF">Salute femminile</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/autopilot" data-cta="home_footer_11">
                  <p className="type_base Type_body1__rMtpF">Autopilot</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/accessories" data-cta="home_footer_12">
                  <p className="type_base Type_body1__rMtpF">Accessori per il sonno</p>
                </a>
              </li>
            </ul>
          </li>
          <li className="Footer_list_item__uEfNi">
            <div className="Footer_expand_controls__oNg7_">
              <input aria-controls="supportoul" className="vh" id="supporto" type="checkbox" name="supporto" />
              <label htmlFor="supporto" className="Footer_checkbox_label__nAOJZ">
                <h3>Supporto</h3>
                <span className="Footer_plus_minus_toggle__HFurj">
                  <div className="Footer_line__ySd5H" style={{ transform: "rotate(90deg)" }} />
                  <div className="Footer_line__ySd5H" />
                </span>
              </label>
            </div>
            <h3 className="Footer_desktop_header__rIHcm">Supporto</h3>
            <ul className="Footer_sublist__o0Kiy " id="supportoul" style={{ "--height": "0" } as CSSProperties}>
              <li className="Footer_sublist_item__rs7ym">
                <a
                  href="https://www.eightsleep.com/it/#nav-bar-link-to-accesso-membri"
                  id="footer-accesso-membri"
                  className="Button_base__NYfuD"
                  role="link"
                  data-cta="home_footer_members"
                >
                  <span className="" style={{ opacity: 1 }}>
                    <p className="type_base Type_body1__rMtpF">Accesso membri</p>
                  </span>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/sleep-elixir-management" data-cta="home_footer_13">
                  <p className="type_base Type_body1__rMtpF">Accesso Sleep Elixir</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://help.eightsleep.com/" data-cta="home_footer_14">
                  <p className="type_base Type_body1__rMtpF">FAQ</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/warranty/" data-cta="home_footer_15">
                  <p className="type_base Type_body1__rMtpF">Garanzia</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/return-policy/" data-cta="home_footer_16">
                  <p className="type_base Type_body1__rMtpF">Politica di reso</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/terms-of-service/" data-cta="home_footer_17">
                  <p className="type_base Type_body1__rMtpF">Termini di servizio</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/accessibility/" data-cta="home_footer_18">
                  <p className="type_base Type_body1__rMtpF">Accessibilità</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/bulkorders/" data-cta="home_footer_19">
                  <p className="type_base Type_body1__rMtpF">Ordini multipli e aziendali</p>
                </a>
              </li>
            </ul>
          </li>
          <li className="Footer_list_item__uEfNi">
            <div className="Footer_expand_controls__oNg7_">
              <input aria-controls="note-legaliul" className="vh" id="note-legali" type="checkbox" name="note-legali" />
              <label htmlFor="note-legali" className="Footer_checkbox_label__nAOJZ">
                <h3>Note legali</h3>
                <span className="Footer_plus_minus_toggle__HFurj">
                  <div className="Footer_line__ySd5H" style={{ transform: "rotate(90deg)" }} />
                  <div className="Footer_line__ySd5H" />
                </span>
              </label>
            </div>
            <h3 className="Footer_desktop_header__rIHcm">Note legali</h3>
            <ul className="Footer_sublist__o0Kiy " id="note-legaliul" style={{ "--height": "0" } as CSSProperties}>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/legal/privacy" data-cta="home_footer_20">
                  <p className="type_base Type_body1__rMtpF">Informativa sulla privacy</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/terms-and-conditions" data-cta="home_footer_21">
                  <p className="type_base Type_body1__rMtpF">Termini e condizioni di vendita</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a
                  href="https://www.eightsleep.com/it/legal/consumer-health-data-privacy-policy"
                  data-cta="home_footer_22"
                >
                  <p className="type_base Type_body1__rMtpF">
                    Informativa sulla privacy dei dati sanitari dei consumatori
                  </p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <a href="https://www.eightsleep.com/it/intellectual-property" data-cta="home_footer_23">
                  <p className="type_base Type_body1__rMtpF">Proprietà intellettuale</p>
                </a>
              </li>
              <li className="Footer_sublist_item__rs7ym">
                <ConsentPreferencesButton className="Button_base__NYfuD" cta="home_footer_privacy" />
              </li>
            </ul>
          </li>
        </ul>
      </div>
      <div className="Footer_contact_container__5I8E9">
        <div className="Footer_social_links__Q4zxR">
          <h3 className="vh">Link sociali</h3>
          <ul>
            <li>
              <a href="https://www.youtube.com/@eight_sleep" aria-label="YouTube social" data-cta="home_footer_24">
                <svg
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                  width={32}
                  height={32}
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="m25.33,7.93c1.03.28,1.84,1.11,2.11,2.17.5,1.91.5,5.91.5,5.91,0,0,0,3.99-.5,5.91-.27,1.06-1.08,1.89-2.11,2.17-1.86.51-9.33.51-9.33.51,0,0-7.47,0-9.33-.51-1.03-.28-1.84-1.11-2.11-2.17-.5-1.91-.5-5.91-.5-5.91,0,0,0-3.99.5-5.91.27-1.06,1.08-1.89,2.11-2.17,1.86-.51,9.33-.51,9.33-.51,0,0,7.47,0,9.33.51Zm-11.57,12.18v-7.47l5.97,3.73-5.97,3.73Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/eightsleep" aria-label="Instagram social" data-cta="home_footer_25">
                <svg
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                  width={32}
                  height={32}
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="m 23.83 27.05 c 0.79 -0.31 1.45 -0.71 2.11 -1.38 c 0.66 -0.66 1.07 -1.33 1.38 -2.12 c 0.29 -0.76 0.5 -1.63 0.55 -2.9 c 0.06 -1.27 0.07 -1.68 0.07 -4.93 s -0.01 -3.65 -0.07 -4.93 c -0.06 -1.27 -0.26 -2.14 -0.55 -2.9 c -0.31 -0.79 -0.71 -1.45 -1.38 -2.12 c -0.66 -0.66 -1.33 -1.07 -2.12 -1.38 c -0.76 -0.3 -1.63 -0.5 -2.9 -0.55 c -1.27 -0.06 -1.68 -0.07 -4.93 -0.07 h 0 c -3.24 0 -3.65 0.01 -4.93 0.07 c -1.27 0.06 -2.14 0.26 -2.9 0.55 c -0.79 0.31 -1.45 0.71 -2.12 1.38 c -0.66 0.66 -1.07 1.33 -1.38 2.12 c -0.3 0.76 -0.5 1.63 -0.56 2.9 c -0.06 1.27 -0.07 1.68 -0.07 4.93 s 0.01 3.65 0.07 4.92 c 0.06 1.27 0.26 2.14 0.55 2.9 c 0.31 0.79 0.71 1.45 1.38 2.12 c 0.66 0.66 1.33 1.07 2.12 1.38 c 0.76 0.3 1.63 0.5 2.9 0.56 c 1.27 0.06 1.68 0.07 4.93 0.07 c 5.183 0.022 5.681 0.15 7.849 -0.604 m -8.249 -21.136 c -0.24 0 -0.47 0 -0.67 0 h 0 c -2.23 0 -2.65 0.01 -3.76 0.06 c -1.16 0.05 -1.8 0.25 -2.22 0.41 c -0.56 0.22 -0.96 0.48 -1.37 0.89 c -0.42 0.42 -0.68 0.82 -0.89 1.37 c -0.16 0.42 -0.36 1.05 -0.41 2.22 c -0.06 1.26 -0.07 1.64 -0.07 4.83 s 0.01 3.57 0.07 4.83 c 0.05 1.16 0.25 1.8 0.41 2.22 c 0.22 0.56 0.48 0.96 0.89 1.37 s 0.82 0.68 1.37 0.89 c 0.42 0.16 1.05 0.36 2.22 0.41 c 1.26 0.06 1.64 0.07 4.83 0.07 s 3.57 -0.01 4.83 -0.07 c 1.16 -0.05 1.8 -0.25 2.22 -0.41 c 0.56 -0.22 0.95 -0.48 1.37 -0.89 c 0.42 -0.42 0.68 -0.81 0.89 -1.37 c 0.16 -0.42 0.36 -1.05 0.41 -2.22 c 0.06 -1.26 0.07 -1.64 0.07 -4.83 s -0.01 -3.57 -0.07 -4.83 c -0.05 -1.16 -0.25 -1.8 -0.41 -2.22 c -0.22 -0.56 -0.48 -0.96 -0.89 -1.37 c -0.42 -0.42 -0.82 -0.68 -1.37 -0.89 c -0.42 -0.16 -1.05 -0.36 -2.22 -0.41 c -1.26 -0.06 -1.64 -0.07 -4.83 -0.07 h -0.4 z m 5.34 3.42 c 0 -0.79 0.64 -1.43 1.43 -1.43 h 0 c 0.79 0 1.43 0.64 1.43 1.43 s -0.64 1.43 -1.43 1.43 s -1.43 -0.64 -1.43 -1.43 z m -4.94 0.24 c -3.39 0 -6.14 2.75 -6.14 6.14 s 2.75 6.13 6.14 6.13 s 6.13 -2.75 6.13 -6.13 s -2.75 -6.14 -6.13 -6.14 z m 0 2.15 c 2.2 0 3.98 1.78 3.98 3.98 s -1.78 3.98 -3.98 3.98 s -3.98 -1.78 -3.98 -3.98 s 1.78 -3.98 3.98 -3.98 z"
                    fill="currentColor"
                    fillRule="evenodd"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a href="https://www.x.com/eightsleep" aria-label="X social" data-cta="home_footer_26">
                <svg
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    fill="currentColor"
                    stroke="none"
                    d="M 19.047468 13.535894 L 30.962132 -0.026775 L 28.139732 -0.026775 L 17.789867 11.747093 L 9.529599 -0.026775 L -0 -0.026775 L 12.493866 17.779091 L -0 31.999893 L 2.8224 31.999893 L 13.745067 19.563627 L 22.4704 31.999893 L 32 31.999893 M 3.841067 2.057493 L 8.177067 2.057493 L 28.137602 30.018028 L 23.800533 30.018028"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="Footer_copyright_and_country__xGtk8">
        <p className="Footer_copyright__4xz_d">© 2026 Eight Sleep. Tutti i diritti riservati.</p>
      </div>
      <div className="Footer_asterisk_container__R7Nn7">
        <section>
          <div className="px-5 py-10 lg:px-16 lg:py-14">
            <div className="max-w-360 mx-auto w-full">
              <h2 className="type_base Type_smallPrint__jlgzo opacity-60 sr-only" style={{ margin: "0px" }}>
                Dichiarazioni di non responsabilità
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                <li
                  id="footnote-clinical"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 1</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      †
                    </span>
                    <span>
                      I risultati individuali variano e potrebbero non essere garantiti. Basato sui dati degli studi
                      interni di Eight Sleep. Il Pod non è un dispositivo medico e non è destinato a diagnosticare,
                      trattare, curare o prevenire alcuna malattia o condizione di salute.
                    </span>
                  </p>
                </li>
                <li
                  id="footnote-variableoutcomes"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 2</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      **
                    </span>
                    <span>I risultati individuali variano e potrebbero non essere garantiti.</span>
                  </p>
                </li>
                <li
                  id="footnote-youngersleepers"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 3</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      ‡
                    </span>
                    <span>Il Pod è raccomandato per gli utenti di età pari o superiore a 16 anni</span>
                  </p>
                </li>
                <li
                  id="footnote-autopilot"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 4</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      ◊
                    </span>
                    <span>È richiesta l'iscrizione ad Autopilot.</span>
                  </p>
                </li>
                <li
                  id="footnote-enhancedautopilot"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 5</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      ◊◊
                    </span>
                    <span>Richiede l'acquisto di Enhanced Autopilot.</span>
                  </p>
                </li>
                <li
                  id="footnote-financing"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 6</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      1
                    </span>
                    <span>
                      {
                        "Affirm: i tassi di finanziamento sono tra lo 0 e il 36% APR. Le opzioni di pagamento tramite Affirm sono soggette a un controllo di idoneità, potrebbero non essere disponibili ovunque e sono fornite da questi partner di prestito: "
                      }
                      <a
                        href="https://www.affirm.com/lenders"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                        data-cta="home_footer_27"
                      >
                        affirm.com/lenders
                      </a>
                      {
                        ". Le opzioni dipendono dall'importo del tuo acquisto e potrebbe essere richiesto un acconto. Residenti della California: I prestiti di Affirm Loan Services, LLC sono effettuati o organizzati in conformità con una licenza della California Finance Lenders Law. Per le licenze e le divulgazioni, consulta "
                      }
                      <a
                        href="https://www.affirm.com/licenses"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                        data-cta="home_footer_28"
                      >
                        affirm.com/licenses
                      </a>
                      . Ad esempio, un acquisto di $800 potrebbe costare $72.21/mese in 12 mesi al 15% APR.
                    </span>
                  </p>
                </li>
                <li
                  id="footnote-klarna"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 7</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      2
                    </span>
                    <span>
                      Pagare in 3/Pagare in 30 giorni di Klarna è un contratto di credito non regolamentato. Le opzioni
                      di pagamento tramite Klarna sono soggette a un controllo di idoneità, potrebbero non essere
                      disponibili ovunque, sono soggette al totale degli ordini. Klarna Financing è regolamentato se
                      addebita interessi o dura più di 12 mesi. Non è regolamentato se è 0% di interessi e 12 mesi o
                      meno. Prendere in prestito più di quanto puoi permetterti o pagare in ritardo può influire
                      negativamente sul tuo stato finanziario e sulla capacità di ottenere credito. Klarna’s Regulated
                      Financing ha un TAEG rappresentativo del 21,9% (fisso).
                    </span>
                  </p>
                </li>
                <li
                  id="footnote-sale"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 8</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      *
                    </span>
                    <span>
                      {
                        "Si applicano termini e condizioni di vendita. Offerta valida solo su prodotti selezionati. Gli sconti vengono applicati automaticamente al checkout e non possono essere combinati con altre promozioni. Vedi i termini e condizioni completi in "
                      }
                      <a
                        href="https://www.eightsleep.com/terms-and-conditions"
                        className="underline"
                        data-cta="home_footer_29"
                      >
                        Termini e Condizioni
                      </a>
                      .
                    </span>
                  </p>
                </li>
                <li
                  id="footnote-temperaturedisplay"
                  className="scroll-mt-28 transition-opacity duration-500 motion-reduce:transition-none opacity-60"
                >
                  <p className="type_base Type_smallPrint__jlgzo flex gap-[0.15em]" style={{ margin: "0px" }}>
                    <span className="sr-only">Nota a piè di pagina 9</span>
                    <span aria-hidden="true" className="shrink-0 align-super text-[0.75em] leading-none">
                      ⧫⧫
                    </span>
                    <span>
                      Le temperature visualizzate possono differire dalla formattazione disponibile nell'app Eight
                      Sleep.
                    </span>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
}
