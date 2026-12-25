---
title: "A new site for a microphone maker"
client: "DPA Microphones"
summary: "A large product site on Umbraco 13 and Razor Pages. Most interactive views render on the server first and JavaScript takes over from there, because search ranking and speed were the main goals."
order: 4
wide: true
noun: "microphones"
field: "#d4df3f"
ink: "#17191b"
tech: ["C#", ".NET", Razor Pages, Umbraco, JavaScript, Sass, Bootstrap]
cover: { src: ./desktop-1.webp, alt: "DPA Microphones home page with a product search over a photo of a microphone" }
mobile: { src: ./mobile-1.webp, alt: "DPA home page on a phone" }
screens:
  - - { src: ./desktop-4.webp, alt: "Handheld microphones listed next to a filter panel" }
    - { src: ./mobile-4.webp, alt: "Microphone listing on a phone" }
  - - { src: ./desktop-5.webp, alt: "Mic University landing page on a dark background" }
    - { src: ./desktop-6.webp, alt: "Mic University articles in horizontal rows" }
  - - { src: ./mobile-2.webp, alt: "Search results on a phone" }
    - { src: ./desktop-2.webp, alt: "Search results updating while typing “micro”" }
  - - { src: ./desktop-7.webp, alt: "Dealer finder with a list and a map of Scandinavia" }
    - { src: ./mobile-7.webp, alt: "Dealer finder on a phone" }
  - - { src: ./mobile-9.webp, alt: "Product configurator on a phone" }
    - { src: ./desktop-9.webp, alt: "Product configurator with colour, technology and connector options" }
  - - { src: ./desktop-8.webp, alt: "Product page for a wireless receiver" }
    - { src: ./desktop-3.webp, alt: "Products menu open" }
---

For this project, I worked on building a new website for DPA Microphones using C#, .NET with Razor Pages, Umbraco 13 as the CMS, Bootstrap, and Sass. The website had a large number of pages and features, some of which were complex both in functionality and structure. The primary goal of the project was to improve search engine visibility and performance, which heavily influenced how we approached both the frontend and backend.

Because of the SEO requirements, we made sure that most interactive views were rendered server-side on the first load using Razor Pages, and then progressively enhanced with JavaScript for client-side interactivity. This hybrid approach allowed us to strike a good balance between fast initial loads and a rich user experience. I found myself in the middle of the stack, often bridging communication between frontend and backend, designing data structures and APIs that would be easy to consume on the client side.

In hindsight, this was a major learning experience for me. I had the freedom to influence how we structured the frontend, but I defaulted to the "old ways" I'd seen in previous projects — building individual pages or sections one at a time and reusing code manually. This resulted in tightly coupled components and a lot of duplicated logic that was hard to maintain or scale. Refactoring was painful, and I realized too late that I should’ve prioritized modularity and reusability from the start.

This project taught me several key lessons: to challenge existing processes when I know there's a better way, to not blindly accept other people's time estimates, and to collaborate more with the team instead of trying to solve everything on my own. These insights have already shaped how I work today — I now design components with reusability in mind and push for a more maintainable and scalable architecture early in the project lifecycle.
