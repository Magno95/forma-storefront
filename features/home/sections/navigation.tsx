import type { CSSProperties } from "react";
import { HomeMenuTrigger, HomeOfferTrigger } from "../home-dialogs";
import { HomeNavigation } from "../home-navigation";

export function NavigationSection() {
  return (
    <HomeNavigation skipLinks={<SkipLinks />} promotion={<Promotion />}>
      <DesktopNavigation />
      <MobileNavigation />
    </HomeNavigation>
  );
}

function SkipLinks() {
  return (
    <>
      <a
        className="skip-main"
        href="#main"
        aria-label="Collegamento di ancoraggio al contenuto principale"
        id="accessible-link-to-main"
        data-cta="home_navigation_accessible-link-to-main"
      >
        Contenuto principale
      </a>
      <a
        className="skip-main"
        href="#footer"
        aria-label="Link di ancoraggio a Footer"
        id="accessible-link-to-footer"
        data-cta="home_navigation_accessible-link-to-footer"
      >
        Piè di pagina
      </a>
      <a
        className="skip-main"
        role="link"
        href="https://www.eightsleep.com/it/accessibility"
        data-cta="home_navigation_2"
      >
        Dichiarazione di accessibilità
      </a>
    </>
  );
}

function Promotion() {
  return (
    <HomeOfferTrigger
      href="/it/pod"
      className="w-full PromoBar_promo_inner_text_clickable__4ESXz"
      id="promo-bar-click"
      data-cta="home_navigation_promo"
    >
      <div className="w-full min-w-0">
        <div
          className="Marquee_marquee__AsTYW Marquee_still__dbZMf"
          style={{ "--marquee-gap": "32px" } as CSSProperties}
        >
          <div className="Marquee_track__F3RUd">
            <div className="Marquee_items__3AEkt">
              <div className="PromoBar_main_item__0ME8m">
                <span className="PromoBar_promo_text__BLLJ2">
                  {"Black Friday: fino a "}
                  <span className="text-white">700 € di sconto</span>
                  {" sul Pod + Base"}
                  <sup className="whitespace-nowrap font-normal top-0 text-[1em] align-[clamp(0px,calc((1em_-_21.5px)*1000),0.3em)]">
                    <span className="text-[length:max(calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px)),calc(1em_-_1000*clamp(0px,(1em_-_21.5px)*1000,1px)))]">
                      *
                    </span>
                  </sup>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeOfferTrigger>
  );
}

function DesktopNavigation() {
  return (
    <div
      className="DesktopHeaderNav_desktop_nav__container__mY4sC DesktopHeaderNav_desktop_nav__container_transparent__x4i0T DesktopHeaderNav_desktop_nav__container_floating__hXIeg"
      style={{ height: "var(--home-navigation-height)" }}
    >
      <div className="home-navigation-desktop-bar DesktopHeaderNav_desktop_nav__container_inner_wrapper__wc3ns DesktopHeaderNav_desktop_nav__container_inner_wrapper_floating__RpV5K DesktopHeaderNav_desktop_nav__container_inner_wrapper_floating_dark__I2CrX">
        <div className="DesktopHeaderNav_desktop_nav__container_inner__CQbWK DesktopHeaderNav_desktop_nav__container_inner_floating__801jE">
          <div className="DesktopHeaderNav_desktop_nav__items_wrapper__B4wnK">
            <ul className="DesktopHeaderNav_desktop_nav__items__GzvQE DesktopHeaderNav_desktop_nav__items_mounted__P9d3Z">
              <li>
                <a
                  className="NavBar_nav_bar_item__W48cu"
                  href="https://www.eightsleep.com/it/pod-cover"
                  data-cta="home_navigation_3"
                >
                  Come funziona il Pod
                </a>
              </li>
              <li>
                <a
                  className="NavBar_nav_bar_item__W48cu"
                  href="https://www.eightsleep.com/it/accessories"
                  data-cta="home_navigation_4"
                >
                  Accessori
                </a>
              </li>
              <li>
                <a className="NavBar_nav_bar_item__W48cu" href="#reviews" data-cta="home_navigation_5">
                  Recensioni
                </a>
              </li>
            </ul>
          </div>
          <a
            className="Button_base__NYfuD DesktopHeaderNav_desktop_nav__logo__zs3gH home-navigation-logo"
            role="link"
            href="/it"
            data-cta="home_navigation_logo"
          >
            <span style={{ opacity: 1 }} className="">
              <picture>
                <img
                  className="Img_img__1JKI7"
                  src="/eight-sleep/Logo_White_xwtn4w-ced96569.svg"
                  alt="Eight Sleep"
                  loading="eager"
                  id="8s-logo-desktop"
                  style={{ objectFit: "contain" }}
                />
              </picture>
            </span>
          </a>
          <div className="DesktopHeaderNav_desktop_nav__right_content__3akfo">
            <a
              href="https://www.eightsleep.com/it/#nav-bar-link-to-accesso-membri"
              id="nav-bar-link-to-accesso-membri"
              className="Button_base__NYfuD NavBar_nav_bar_item__W48cu LoginButton_login_button__n5oDy"
              role="link"
              data-cta="home_navigation_members"
            >
              <span className="" style={{ opacity: 1 }}>
                Accesso membri
              </span>
            </a>
            <HomeMenuTrigger
              className="cursor-pointer flex items-center gap-1"
              aria-label="Cambia regione"
              data-cta="home_navigation_region"
              menu="region"
            >
              <img
                alt="Bandiera Italy"
                loading="eager"
                width={21}
                height={15}
                decoding="async"
                className="rounded-[2px]"
                src="/eight-sleep/it-919398e6-450107c0.svg"
                style={{ color: "transparent" }}
              />
              <span style={{ transform: "rotate(180deg)" }}>
                <svg
                  width={16}
                  height={16}
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M3.40751 10.1757L3.8248 10.5927C3.92357 10.6914 4.08371 10.6914 4.18249 10.5927L8.00008 6.78669L11.8177 10.5927C11.9165 10.6914 12.0766 10.6914 12.1754 10.5927L12.5927 10.1757C12.6914 10.077 12.6914 9.91693 12.5927 9.81821L8.17891 5.4074C8.08015 5.3087 7.92001 5.3087 7.82122 5.4074L3.40748 9.81821C3.30872 9.91693 3.30872 10.077 3.40751 10.1757Z" />
                </svg>
              </span>
            </HomeMenuTrigger>
            <div className="CartButton_cart_button__container__VSnRy">
              <a
                href="/it/cart"
                id="cart-open-link"
                className="Button_base__NYfuD CartButton_cart_button__icon__GLEJZ"
                role="link"
                aria-label="Apri il carrello"
                data-cta="home_navigation_cart"
              >
                <span className="" style={{ opacity: 1 }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width={21} height={22} viewBox="0 0 21 22" fill="none">
                    <path
                      d="M9.49133 18.1635C9.49133 18.4031 9.42055 18.6373 9.28793 18.8366C9.15532 19.0358 8.96683 19.1911 8.7463 19.2828C8.52577 19.3745 8.2831 19.3985 8.04899 19.3517C7.81488 19.305 7.59983 19.1896 7.43104 19.0201C7.26226 18.8507 7.14731 18.6348 7.10074 18.3998C7.05418 18.1648 7.07808 17.9212 7.16942 17.6998C7.26077 17.4784 7.41546 17.2892 7.61393 17.1561C7.8124 17.023 8.04574 16.9519 8.28444 16.9519C8.60453 16.9519 8.91151 17.0796 9.13784 17.3068C9.36418 17.534 9.49133 17.8421 9.49133 18.1635ZM16.1292 16.9519C15.8905 16.9519 15.6572 17.023 15.4587 17.1561C15.2602 17.2892 15.1055 17.4784 15.0142 17.6998C14.9229 17.9212 14.899 18.1648 14.9455 18.3998C14.9921 18.6348 15.107 18.8507 15.2758 19.0201C15.4446 19.1896 15.6597 19.305 15.8938 19.3517C16.1279 19.3985 16.3705 19.3745 16.5911 19.2828C16.8116 19.1911 17.0001 19.0358 17.1327 18.8366C17.2653 18.6373 17.3361 18.4031 17.3361 18.1635C17.3361 17.8421 17.209 17.534 16.9826 17.3068C16.7563 17.0796 16.4493 16.9519 16.1292 16.9519ZM19.728 7.42166L17.794 14.4092C17.6876 14.7909 17.4602 15.1274 17.1462 15.3676C16.8321 15.6079 16.4486 15.7387 16.0538 15.7404H8.59823C8.20225 15.7402 7.81719 15.61 7.50177 15.3697C7.18636 15.1293 6.95791 14.792 6.85126 14.4092L4.20516 4.83654H2.85344C2.6934 4.83654 2.53991 4.77272 2.42674 4.65911C2.31358 4.54551 2.25 4.39143 2.25 4.23077C2.25 4.07011 2.31358 3.91603 2.42674 3.80243C2.53991 3.68882 2.6934 3.625 2.85344 3.625H4.66378C4.79571 3.62497 4.92401 3.66835 5.02904 3.74849C5.13408 3.82863 5.21006 3.94111 5.24535 4.06873L5.96043 6.65385H19.1464C19.2395 6.65383 19.3312 6.6754 19.4146 6.71688C19.4979 6.75836 19.5706 6.81863 19.6269 6.89297C19.6832 6.9673 19.7216 7.05371 19.7392 7.14542C19.7567 7.23713 19.7529 7.33167 19.728 7.42166ZM18.3522 7.86538H6.29609L8.01666 14.0851C8.05196 14.2127 8.12793 14.3252 8.23297 14.4054C8.338 14.4855 8.4663 14.5289 8.59823 14.5288H16.0538C16.1857 14.5289 16.314 14.4855 16.4191 14.4054C16.5241 14.3252 16.6001 14.2127 16.6354 14.0851L18.3522 7.86538Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </a>
            </div>
            <a
              id="nav-get-pod-btn"
              className="Button_base__NYfuD home-navigation-cta DesktopHeaderNav_desktop_nav__cta_button__ORcXl"
              role="link"
              aria-label="Accedi all'offerta"
              href="/it/pod"
              data-cta="home_navigation_nav-get-pod-btn"
            >
              <span className="Button_button_span__owTS_" style={{ opacity: 1 }}>
                Accedi all'offerta
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileNavigation() {
  return (
    <div className="MobileHeaderNav_mobile_nav__container__P0Rek">
      <div className="MobileHeaderNav_mobile_nav__upper__l5t9p">
        <div className="MobileHeaderNav_mobile_nav__left_items__U92N7">
          <HomeMenuTrigger
            id="hamburger"
            className="Button_base__NYfuD MobileHeaderNav_mobile_nav__hamburger_button__O9LtD MobileHeaderNav_black_text__dIHFU"
            aria-label="Apri menu"
            data-cta="home_navigation_menu"
            menu="navigation"
          >
            <span style={{ opacity: 1 }} className="">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M2.25 9H21.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
                <path d="M2.25 15H21.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
              </svg>
            </span>
          </HomeMenuTrigger>
          <a
            className="Button_base__NYfuD MobileHeaderNav_mobile_nav__logo__u1ooF MobileHeaderNav_mobile_nav__logo_black__UGzRy"
            role="link"
            href="/it"
            data-cta="home_navigation_logo"
          >
            <span style={{ opacity: 1 }} className="">
              <picture>
                <img
                  className="Img_img__1JKI7"
                  src="/eight-sleep/Logo_White_xwtn4w-ced96569.svg"
                  alt="Eight Sleep"
                  loading="eager"
                  id="8s-logo-mobile"
                  style={{ objectFit: "contain" }}
                />
              </picture>
            </span>
          </a>
        </div>
        <div className="MobileHeaderNav_mobile_nav__right_content__dKAyy">
          <HomeMenuTrigger
            className="cursor-pointer flex items-center gap-1"
            aria-label="Cambia regione"
            data-cta="home_navigation_region"
            menu="region"
          >
            <img
              alt="Bandiera Italy"
              loading="eager"
              width={21}
              height={15}
              decoding="async"
              className="rounded-[2px]"
              src="/eight-sleep/it-919398e6-450107c0.svg"
              style={{ color: "transparent" }}
            />
            <span style={{ transform: "rotate(180deg)" }}>
              <svg
                width={16}
                height={16}
                viewBox="0 0 16 16"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M3.40751 10.1757L3.8248 10.5927C3.92357 10.6914 4.08371 10.6914 4.18249 10.5927L8.00008 6.78669L11.8177 10.5927C11.9165 10.6914 12.0766 10.6914 12.1754 10.5927L12.5927 10.1757C12.6914 10.077 12.6914 9.91693 12.5927 9.81821L8.17891 5.4074C8.08015 5.3087 7.92001 5.3087 7.82122 5.4074L3.40748 9.81821C3.30872 9.91693 3.30872 10.077 3.40751 10.1757Z" />
              </svg>
            </span>
          </HomeMenuTrigger>
          <div className="CartButton_cart_button__container__VSnRy">
            <a
              href="/it/cart"
              id="cart-open-link-mobile"
              className="Button_base__NYfuD CartButton_cart_button__icon__GLEJZ"
              role="link"
              aria-label="Apri il carrello"
              data-cta="home_navigation_cart"
            >
              <span className="" style={{ opacity: 1 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width={21} height={22} viewBox="0 0 21 22" fill="none">
                  <path
                    d="M9.49133 18.1635C9.49133 18.4031 9.42055 18.6373 9.28793 18.8366C9.15532 19.0358 8.96683 19.1911 8.7463 19.2828C8.52577 19.3745 8.2831 19.3985 8.04899 19.3517C7.81488 19.305 7.59983 19.1896 7.43104 19.0201C7.26226 18.8507 7.14731 18.6348 7.10074 18.3998C7.05418 18.1648 7.07808 17.9212 7.16942 17.6998C7.26077 17.4784 7.41546 17.2892 7.61393 17.1561C7.8124 17.023 8.04574 16.9519 8.28444 16.9519C8.60453 16.9519 8.91151 17.0796 9.13784 17.3068C9.36418 17.534 9.49133 17.8421 9.49133 18.1635ZM16.1292 16.9519C15.8905 16.9519 15.6572 17.023 15.4587 17.1561C15.2602 17.2892 15.1055 17.4784 15.0142 17.6998C14.9229 17.9212 14.899 18.1648 14.9455 18.3998C14.9921 18.6348 15.107 18.8507 15.2758 19.0201C15.4446 19.1896 15.6597 19.305 15.8938 19.3517C16.1279 19.3985 16.3705 19.3745 16.5911 19.2828C16.8116 19.1911 17.0001 19.0358 17.1327 18.8366C17.2653 18.6373 17.3361 18.4031 17.3361 18.1635C17.3361 17.8421 17.209 17.534 16.9826 17.3068C16.7563 17.0796 16.4493 16.9519 16.1292 16.9519ZM19.728 7.42166L17.794 14.4092C17.6876 14.7909 17.4602 15.1274 17.1462 15.3676C16.8321 15.6079 16.4486 15.7387 16.0538 15.7404H8.59823C8.20225 15.7402 7.81719 15.61 7.50177 15.3697C7.18636 15.1293 6.95791 14.792 6.85126 14.4092L4.20516 4.83654H2.85344C2.6934 4.83654 2.53991 4.77272 2.42674 4.65911C2.31358 4.54551 2.25 4.39143 2.25 4.23077C2.25 4.07011 2.31358 3.91603 2.42674 3.80243C2.53991 3.68882 2.6934 3.625 2.85344 3.625H4.66378C4.79571 3.62497 4.92401 3.66835 5.02904 3.74849C5.13408 3.82863 5.21006 3.94111 5.24535 4.06873L5.96043 6.65385H19.1464C19.2395 6.65383 19.3312 6.6754 19.4146 6.71688C19.4979 6.75836 19.5706 6.81863 19.6269 6.89297C19.6832 6.9673 19.7216 7.05371 19.7392 7.14542C19.7567 7.23713 19.7529 7.33167 19.728 7.42166ZM18.3522 7.86538H6.29609L8.01666 14.0851C8.05196 14.2127 8.12793 14.3252 8.23297 14.4054C8.338 14.4855 8.4663 14.5289 8.59823 14.5288H16.0538C16.1857 14.5289 16.314 14.4855 16.4191 14.4054C16.5241 14.3252 16.6001 14.2127 16.6354 14.0851L18.3522 7.86538Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </a>
          </div>
          <a
            id="nav-get-pod-btn-mobile"
            className="Button_base__NYfuD Button_dark__hONrt DesktopHeaderNav_desktop_nav__cta_button__ORcXl"
            role="link"
            aria-label="Accedi all'offerta"
            href="/it/pod"
            data-cta="home_navigation_nav-get-pod-btn"
          >
            <span style={{ opacity: 1 }} className="Button_button_span__owTS_">
              Accedi all'offerta
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
