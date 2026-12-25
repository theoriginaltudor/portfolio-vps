---
title: "The lottery site, rebuilt in Remix"
client: "Landbrugslotteriet"
summary: "A full front-end port from Razor Pages and jQuery to Remix, React and Tailwind, fed by Umbraco’s Delivery API. The content that matters streams in first."
order: 1
wide: true
noun: "lottery tickets"
field: "#f47b3e"
ink: "#0b2e2b"
tech: [Remix, React, React Router, Zustand, Tailwind CSS, Vite, Umbraco]
cover: { src: ./desktop-3.webp, alt: "Landbrugslotteriet home page with a gold prize banner, a bee and a row of lottery tickets" }
mobile: { src: ./mobile-3.webp, alt: "The same home page on a phone" }
screens:
  - - { src: ./desktop-1.webp, alt: "Page for finding a ticket by typing your own number" }
    - { src: ./mobile-1.webp, alt: "Number search on a phone" }
  - - { src: ./mobile-2.webp, alt: "Basket on a phone with a countdown to complete the order" }
    - { src: ./desktop-2.webp, alt: "Basket drawer with one ticket, a checkout timer and a countdown to the draw" }
  - - { src: ./desktop-4.webp, alt: "MitID login page with a countdown to the next draw" }
    - { src: ./mobile-4.webp, alt: "MitID login on a phone" }
  - - { src: ./mobile-5.webp, alt: "Mobile menu open over the login page" }
    - { src: ./desktop-5.webp, alt: "Page for checking whether a ticket has won" }
---

I recently worked on rebuilding the Landbrugslotteriet website — a complete frontend port from an older .NET Razor Pages and vanilla JavaScript setup to a modern stack powered by [RemixJS](https://remix.run/), React, Tailwind CSS, and Vite. The backend remained on Umbraco, but we used the new **Umbraco 13 Delivery API**, which provided a much cleaner and more efficient way to fetch content compared to the legacy rendering logic.

This wasn't a straightforward migration — most components had to be rewritten from scratch. I made architectural decisions around routing, state management using [Zustand](https://zustand-demo.pmnd.rs/), and performance optimizations. I implemented data streaming with RemixJs’ defer() and loader APIs to get critical content on the screen faster. Skeleton loaders were added for perceived performance, and SEO was treated as a first-class concern throughout the project. Remix’s server rendering model made it easier to implement solid metadata and semantic HTML structure.

One of the bigger challenges was achieving parity with the legacy frontend while modernizing UX patterns. This meant translating imperative jQuery behaviors into declarative, maintainable React components. At the same time, we had to ensure mobile responsiveness and accessibility. Tailwind CSS proved invaluable here for speeding up layout decisions and enforcing consistency. I also tweaked the build pipeline with Vite to support fast local iteration and production-grade asset optimization.

The end result was a much faster, more maintainable frontend codebase with improved SEO scores and reduced time-to-interactive. This project gave me the opportunity to apply performance tuning, SSR best practices, and UX design patterns in a real production context. It’s a great example of taking legacy systems into modern territory without throwing away what still works on the backend.
