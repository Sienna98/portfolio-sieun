export const menuList = [
  {
    category: "About",
    list: [
      { title: "About me", link: "/AboutMe", type: "router" },
      { title: "Experience", link: "/Experience", type: "router" },
    ],
  },
  {
    category: "Side Project",
    list: [
      {
        title: "KOP Workflow",
        link: "/KopWorkflow",
        type: "router",
      },
      {
        title: "EverAfter Films",
        link: "/EverAfterFilms",
        type: "router",
      },
      // 미공개 (2026-12-22) — 다시 열려면 주석 해제 + 각 page.tsx 의 notFound() 제거
      // {
      //   title: "Purple Place",
      //   link: "/PurplePlace",
      //   type: "router",
      // },
      // {
      //   title: "Jamongda",
      //   link: "/Jamongda",
      //   type: "router",
      // },
    ],
  },
  // {
  //   category: "UI-component",
  //   list: [
  //     { title: "Alert", link: "/Alert", type: "router" },
  //     { title: "Button", link: "/Button", type: "router" },
  //     { title: "Card", link: "/Card", type: "router" },
  //     { title: "Checkbox", link: "/Checkbox", type: "router" },
  //     { title: "Confirm", link: "/Confirm", type: "router" },
  //     { title: "Input", link: "/Input", type: "router" },
  //     { title: "Modal", link: "/Modal", type: "router" },
  //     { title: "Progress", link: "/Progress", type: "router" },
  //     { title: "Selector", link: "/Selector", type: "router" },
  //   ],
  // },
  // {
  //   category: "Clone Coding (desktop)",
  //   list: [
  //     {
  //       title: "Starbucks",
  //       link: "https://elegant-begonia-dba8ef.netlify.app",
  //       type: "window",
  //     },
  //     { title: "Movv", link: "https://unrivaled-longma-60ac49.netlify.app" },
  //     {
  //       title: "Nongshim nav",
  //       link: "https://silver-frangollo-742fe8.netlify.app",
  //       type: "window",
  //     },
  //   ],
  // },
];
