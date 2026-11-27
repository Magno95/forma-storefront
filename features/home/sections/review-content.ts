export type MemberReview = {
  name: string;
  label: string;
  quote: string;
  alt: string;
  image: string;
  mobileAvif: string;
  wideAvif: string;
};

export type SocialPost = {
  name: string;
  handle: string;
  image: string;
  postedAt: string;
  message: string;
  verified?: boolean;
  threads?: boolean;
};

type ReviewGroup = {
  review: MemberReview;
  posts: readonly SocialPost[];
  postWidthClass: string;
  cta: { mobile: number; mobileLoop: number; desktop: number; desktopLoop: number };
};

export const reviewGroups: readonly ReviewGroup[] = [
  {
    review: {
      name: "Marni",
      label: "Membro di Eight Sleep",
      quote:
        "“Il Pod ha messo fine alle nostre liti sulla temperatura e ci ha dato la notte perfetta per entrambi. Nessun compromesso. Oggi è fondamentale per come rendo, dall'allenamento alla concentrazione.”",
      image: "homepage-reviews-marni-03ece7cc.jpg",
      alt: "Marni seduta, con il mento appoggiato sulla mano",
      wideAvif: "homepage-reviews-marni-69cf4811.avif",
      mobileAvif: "homepage-reviews-marni-806cf3f1.avif",
    },
    posts: [
      {
        name: "Mark Zuckerberg",
        handle: "@zuck",
        image: "zuckpfp-0052bf46.jpg",
        postedAt: "7:10 PM · Jul 10, 2023",
        message: "7-8 hours usually. Really dialed in my sleep with Eight Sleep and Oura.",
        verified: true,
        threads: true,
      },
      {
        name: "Elon Musk",
        handle: "@elonmusk",
        image: "yRsRRjGO_normal-e109b3a1.jpg",
        postedAt: "7:17 AM · Feb 28, 2023",
        message: "@eightsleep It’s good",
        verified: true,
      },
    ],
    postWidthClass: "lg:w-[330px]",
    cta: { mobile: 1, mobileLoop: 6, desktop: 11, desktopLoop: 16 },
  },
  {
    review: {
      name: "Dr. Uday Gulati",
      label: "Membro di Eight Sleep",
      quote: "“Nel giro di 3 settimane ho visto grandi miglioramenti nel sonno REM e in quello profondo.”",
      image: "homepage-reviews-gulati-0b4706af.jpg",
      alt: "Il dottor Uday Gulati a casa",
      wideAvif: "homepage-reviews-gulati-b60d6047.avif",
      mobileAvif: "homepage-reviews-gulati-46354f74.avif",
    },
    posts: [
      {
        name: "kim",
        handle: "@kippahxbt",
        image: "homepage-reviews-kippahxbt-1970457b.jpg",
        postedAt: "6:31 AM · Aug 9, 2026",
        message: "@0xdotdot You need an @eightsleep life changer",
      },
      {
        name: "matt kita",
        handle: "@mattkita",
        image: "qog7vu3l_200x200-a5e58925.jpg",
        postedAt: "6:12 PM · Aug 18, 2026",
        message: "@joaodealmeida_ @eightsleep its the best product i own.",
      },
    ],
    postWidthClass: "lg:w-[210px]",
    cta: { mobile: 2, mobileLoop: 7, desktop: 12, desktopLoop: 17 },
  },
  {
    review: {
      name: "Kate M",
      label: "Membro di Eight Sleep",
      quote: "“Mi ha aiutata tantissimo a non svegliarmi più fradicia di sudore o congelata.”",
      image: "homepage-reviews-kate-27858e9b.jpg",
      alt: "Kate M a casa",
      wideAvif: "homepage-reviews-kate-d4e9f3e1.avif",
      mobileAvif: "homepage-reviews-kate-6fef3bc5.avif",
    },
    posts: [
      {
        name: "Arthur Lee",
        handle: "@arthurlee",
        image: "CiLPP0N7_200x200-de1e6aa1.png",
        postedAt: "11:09 PM · Aug 14, 2026",
        message: "@Scobleizer @eightsleep We love ours - one the luxury purchases that I was happy to pay.",
      },
      {
        name: "Kate Wauck",
        handle: "@wauckward",
        image: "UOJHvAtD_200x200-bf03cfed.png",
        postedAt: "3:08 PM · Aug 25, 2026",
        message: "@m_franceschetti @eightsleep Best product. Protected my sleep through two pregnancies!!",
      },
    ],
    postWidthClass: "lg:w-[330px]",
    cta: { mobile: 3, mobileLoop: 8, desktop: 13, desktopLoop: 18 },
  },
  {
    review: {
      name: "Austin e Brianna",
      label: "Membri di Eight Sleep",
      quote: "“Io sto bene sul mio lato fresco del letto e lei può tenersi il suo lato caldo.”",
      image: "homepage-reviews-austin-938c0556.jpg",
      alt: "Austin e Brianna seduti insieme a casa",
      wideAvif: "homepage-reviews-austin-10bb9f4e.avif",
      mobileAvif: "homepage-reviews-austin-9d1b05ea.avif",
    },
    posts: [
      {
        name: "litch_e",
        handle: "@Litch_E",
        image: "-xjB1YKc_200x200-ced09af8.jpg",
        postedAt: "4:59 PM · Dec 18, 2024",
        message:
          "@eightsleep It's true. It's the best investment my wife and I have made for our sleep health. She's warm, I'm cool. Easier to fall asleep and stay asleep",
      },
      {
        name: "Marvin Schwaibold",
        handle: "@MSchwaibold",
        image: "7J1KJxpO_200x200-7009dc5e.jpg",
        postedAt: "5:01 PM · Aug 4, 2026",
        message: "@SamuelBeek get an @eightsleep ... you wont regret it",
      },
    ],
    postWidthClass: "lg:w-[432px]",
    cta: { mobile: 4, mobileLoop: 9, desktop: 14, desktopLoop: 19 },
  },
  {
    review: {
      name: "Martin",
      label: "Membro di Eight Sleep",
      quote:
        "“Il Pod ha messo fine al surriscaldamento e ora dormo profondamente e alla temperatura giusta tutto l'anno. Mi dà la concentrazione che serve come professore e la resa che serve come ballerino.”",
      image: "homepage-reviews-martin-2dec73ed.jpg",
      alt: "Martin in piedi, maglietta nera e sorriso",
      wideAvif: "homepage-reviews-martin-36d51afd.avif",
      mobileAvif: "homepage-reviews-martin-d406fa3b.avif",
    },
    posts: [
      {
        name: "Kyle Lacy",
        handle: "@kyleplacy",
        image: "RYx34XcV_200x200-bd62534c.jpg",
        postedAt: "1:08 PM · Aug 1, 2026",
        message: "A couple nights with @eightsleep and I’m fully bought in. Great sleep. 💯 recommend 10/10",
      },
      {
        name: "Stu Smith",
        handle: "@stuthesmith",
        image: "x4Eoyxbb_200x200-38adeca2.jpg",
        postedAt: "10:37 PM · Aug 1, 2026",
        message: "@kyleplacy @a_zatarain @eightsleep 3 years in and it’s still essential to my life",
      },
    ],
    postWidthClass: "lg:w-[330px]",
    cta: { mobile: 5, mobileLoop: 10, desktop: 15, desktopLoop: 20 },
  },
];
