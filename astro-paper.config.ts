import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://aolf-blog.vercel.app/",
    title: "AOLF Blog",
    description:
      "Discover yoga, meditation, Sudarshan Kriya, and community for a happier, healthier life in Nagavara, Bengaluru.",
    author: "AOLF Club",
    profile: "https://aolf.club",
    ogImage: "seva-hub-og.png",
    lang: "en",
    timezone: "Asia/Kolkata",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [],
});
