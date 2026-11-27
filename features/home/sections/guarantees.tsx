export function GuaranteesSection() {
  return (
    <section className="bg-white" data-home-section="guarantees">
      <div className="px-5 py-16 lg:px-16 lg:py-20">
        <div className="max-w-360 mx-auto flex w-full flex-col items-center">
          <ul className="m-0 flex w-full max-w-[640px] list-none flex-col justify-center gap-4 p-0 md:max-w-none md:flex-row md:gap-8">
            <li
              className="flex list-none flex-col rounded-[10px] bg-[#F9F8F7] px-[44.8px] py-12 md:rounded-[8px] items-center text-center"
              style={{ opacity: 0, transform: "translateY(24px)" }}
            >
              <span className="mb-4 block w-8">
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  width={32}
                  height={32}
                  style={{ color: "black" }}
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M9.91673 3.47589C10.1354 3.69448 10.2024 4.02252 10.087 4.30936C9.51905 5.72121 9.3787 7.26878 9.68341 8.7597C9.98813 10.2506 10.7245 11.6192 11.801 12.6953C12.8775 13.7713 14.2466 14.5075 15.7383 14.8121C17.23 15.1167 18.7783 14.9764 20.1908 14.4086C20.4776 14.2933 20.8055 14.3603 21.024 14.5789C21.2426 14.7974 21.3096 15.1253 21.1943 15.4121C20.5012 17.1362 19.3079 18.6134 17.7679 19.6538C16.228 20.6942 14.4118 21.2501 12.5532 21.25H12.5524C10.391 21.2477 8.29775 20.4939 6.6314 19.1177C4.96505 17.7416 3.8294 15.8289 3.41923 13.7074C3.00905 11.5859 3.3499 9.38787 4.38332 7.49011C5.41674 5.59234 7.07834 4.11309 9.08321 3.30585C9.37002 3.19037 9.69807 3.25729 9.91673 3.47589ZM8.12965 5.5626C7.1422 6.24831 6.32067 7.1585 5.7383 8.22796C4.87619 9.81115 4.59186 11.6448 4.93403 13.4145C5.2762 15.1843 6.22358 16.78 7.61383 17.9281C9.0041 19.0762 10.7506 19.7052 12.5541 19.7071C14.1046 19.707 15.6196 19.2432 16.9042 18.3753C17.7052 17.8342 18.3937 17.1515 18.9388 16.3655C17.7826 16.5731 16.5918 16.5611 15.4296 16.3237C13.6417 15.9586 12.0006 15.0763 10.7102 13.7864C9.41983 12.4965 8.5371 10.856 8.17181 9.06864C7.9345 7.90754 7.92236 6.71779 8.12965 5.5626Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <h3 className="type_base Type_headchapter__nwPHK text-black" style={{ margin: 0 }}>
                Provalo senza impegno per 30 notti
              </h3>
              <p
                className="type_base Type_body2__7cQr6 mt-2 max-w-[35ch] text-black/50 mx-auto"
                style={{ margin: 0, marginTop: "8px" }}
              >
                Goditi il Pod a casa e restituiscilo per un rimborso completo se non ti piace.
              </p>
            </li>
            <li
              className="flex list-none flex-col rounded-[10px] bg-[#F9F8F7] px-[44.8px] py-12 md:rounded-[8px] items-center text-center"
              style={{ opacity: 0, transform: "translateY(24px)" }}
            >
              <span className="mb-4 block w-8">
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  width={32}
                  height={32}
                  style={{ color: "black" }}
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M12.7692 16V6C12.7692 5.73478 12.6557 5.48043 12.4538 5.29289C12.2518 5.10536 11.9779 5 11.6923 5H3.07692C2.7913 5 2.51738 5.10536 2.31542 5.29289C2.11346 5.48043 2 5.73478 2 6V16C2 16.2652 2.11346 16.5195 2.31542 16.7071C2.51738 16.8946 2.7913 17 3.07692 17H3.61538M12.7692 16C12.7692 16.2652 12.6557 16.5195 12.4538 16.7071C12.2518 16.8946 11.9779 17 11.6923 17H8.99997M12.7692 16V7.99999C12.7692 7.73477 12.8826 7.48042 13.0846 7.29288C13.2866 7.10535 13.5605 6.99999 13.8461 6.99999H16.631C16.9166 7.00005 17.1905 7.10544 17.3924 7.29299L21.069 10.707C21.271 10.8945 21.3845 11.1488 21.3845 11.414V16C21.3845 16.2652 21.2711 16.5195 21.0691 16.7071C20.8672 16.8946 20.5932 17 20.3076 17H19.7692M12.7692 16C12.7692 16.2652 12.8826 16.5195 13.0846 16.7071C13.2866 16.8946 13.5605 17 13.8461 17H14.3846M4.15384 17C4.15384 17.5304 4.38076 18.0391 4.78468 18.4142C5.1886 18.7893 5.73644 19 6.30767 19C6.87891 19 7.42674 18.7893 7.83067 18.4142C8.23459 18.0391 8.46151 17.5304 8.46151 17C8.46151 16.4696 8.23459 15.9609 7.83067 15.5858C7.42674 15.2107 6.87891 15 6.30767 15C5.73644 15 5.1886 15.2107 4.78468 15.5858C4.38076 15.9609 4.15384 16.4696 4.15384 17ZM14.923 17C14.923 17.5304 15.1499 18.0391 15.5539 18.4142C15.9578 18.7893 16.5056 19 17.0769 19C17.6481 19 18.1959 18.7893 18.5999 18.4142C19.0038 18.0391 19.2307 17.5304 19.2307 17C19.2307 16.4696 19.0038 15.9609 18.5999 15.5858C18.1959 15.2107 17.6481 15 17.0769 15C16.5056 15 15.9578 15.2107 15.5539 15.5858C15.1499 15.9609 14.923 16.4696 14.923 17Z"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h3 className="type_base Type_headchapter__nwPHK text-black" style={{ margin: 0 }}>
                Spedizione e resi gratuiti
              </h3>
              <p
                className="type_base Type_body2__7cQr6 mt-2 max-w-[35ch] text-black/50 mx-auto"
                style={{ margin: 0, marginTop: "8px" }}
              >
                Spedizione gratuita in oltre 35 paesi con resi facili e gratuiti.
              </p>
            </li>
            <li
              className="flex list-none flex-col rounded-[10px] bg-[#F9F8F7] px-[44.8px] py-12 md:rounded-[8px] items-center text-center"
              style={{ opacity: 0, transform: "translateY(24px)" }}
            >
              <span className="mb-4 block w-8">
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  width={32}
                  height={32}
                  style={{ color: "black" }}
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.5148 2.18998C12.2305 1.93667 11.8014 1.93667 11.5171 2.18998C9.2388 4.2195 6.24149 5.26962 3.18278 5.10835C2.82702 5.0896 2.50716 5.32369 2.41746 5.66846C2.13943 6.73703 1.99915 7.83637 2 8.94009L2 8.94071L2.75 8.94009H2C2 15.0091 6.18062 20.1027 11.8303 21.5461C11.9521 21.5772 12.0798 21.5772 12.2016 21.5461C17.8513 20.1027 22.0319 15.0102 22.0319 8.94009C22.0319 7.81042 21.8867 6.71462 21.6145 5.66847C21.5248 5.32369 21.2049 5.0896 20.8491 5.10835C17.7904 5.26962 14.7931 4.2195 12.5148 2.18998ZM3.5 8.93948C3.49937 8.16142 3.57805 7.38579 3.73457 6.62438C6.74766 6.63857 9.67437 5.61676 12.016 3.73249C14.3576 5.61676 17.2842 6.63856 20.2973 6.62438C20.451 7.37214 20.5319 8.14618 20.5319 8.94009C20.5319 14.2352 16.9296 18.7012 12.016 20.0437C7.10238 18.7012 3.5 14.2342 3.5 8.94009L3.5 8.93948ZM15.633 10.4945C15.927 10.2027 15.9287 9.72781 15.6369 9.43386C15.345 9.13991 14.8702 9.13819 14.5762 9.43003L10.9864 12.994L9.45573 11.4743C9.16178 11.1825 8.68691 11.1842 8.39507 11.4781C8.10324 11.7721 8.10496 12.247 8.3989 12.5388L10.458 14.5831C10.7505 14.8734 11.2224 14.8734 11.5148 14.5831L15.633 10.4945Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <h3 className="type_base Type_headchapter__nwPHK text-black" style={{ margin: 0 }}>
                Garanzia senza pensieri
              </h3>
              <p
                className="type_base Type_body2__7cQr6 mt-2 max-w-[35ch] text-black/50 mx-auto"
                style={{ margin: 0, marginTop: "8px" }}
              >
                Protezione Pod in corso per un massimo di 5 anni. Si applicano i termini di garanzia.
                <sup
                  className="whitespace-nowrap font-normal text-[length:calc(10px_+_3*clamp(0px,(1em_-_21.5px)*1000,1px)_+_2*clamp(0px,(1em_-_23.5px)*1000,1px)_+_3*clamp(0px,(1em_-_31.5px)*1000,1px))]"
                  data-footnote-order="4"
                  data-footnote-symbol="◊◊"
                >
                  ◊◊
                </sup>
              </p>
            </li>
          </ul>
          <p
            className="type_base Type_body2__7cQr6 max-w-[570px] text-center text-black mt-16"
            style={{ margin: 0, marginTop: "64px" }}
          >
            Attualmente spediamo nelle seguenti regioni: Australia, Bahrain, Canada, Unione Europea (esclusi Cipro,
            Grecia e Malta), Kuwait, Messico, Qatar, Arabia Saudita, Svizzera, Singapore, Regno Unito, Emirati Arabi
            Uniti e Stati Uniti (esclusi Alaska, Hawaii, Porto Rico e altri territori degli Stati Uniti).
          </p>
        </div>
      </div>
    </section>
  );
}
