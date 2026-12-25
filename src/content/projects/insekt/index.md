---
title: "A map of Denmark’s insect hotels"
client: "Landbrugslotteriet"
summary: "A map section that editors can drop into any page. Visitors browse hotels by city, open one for details and submit their own for approval."
order: 2
noun: "insect hotels"
field: "#f6bd3a"
ink: "#12403d"
tech: ["C#", ".NET", Razor Pages, JavaScript, Sass, Bootstrap, Umbraco]
cover: { src: ./desktop-1.webp, alt: "Map of Denmark covered in numbered pins, one for each group of insect hotels" }
mobile: { src: ./mobile-1.webp, alt: "The insect hotel map on a phone, centred on Zealand" }
screens:
  - - { src: ./desktop-3.webp, alt: "Map zoomed in on Vadum with a list of its insect hotels" }
    - { src: ./mobile-3.webp, alt: "City list open on a phone, above a ranking of top destinations" }
  - - { src: ./mobile-2.webp, alt: "First step of the submission form on a phone" }
    - { src: ./desktop-2.webp, alt: "Submission form open in the side panel next to the map" }
  - - { src: ./desktop-4.webp, alt: "Details for one insect hotel in the side panel" }
    - { src: ./mobile-4.webp, alt: "Details for Hotel Småkryb, a wooden insect hotel built by a school" }
---

As part of a modernization initiative for Landbrugslotteriet's website, I built a reusable interactive map section that displays insect hotel locations across Denmark. This feature was designed to be modular and CMS-configurable, allowing editors to insert it anywhere on the site without needing developer involvement. The project involved full-stack development using C#, .NET with Razor Pages on the backend, and modern JavaScript (ES6), Sass, and Bootstrap on the frontend.

One of the key challenges was handling the dynamic rendering of a large number of map points while maintaining performance and UX quality. I implemented a system where hotels are grouped by city, and only relevant clusters are shown as the user navigates. When a map point is clicked, a side panel opens showing detailed information, including address and description, pulled directly from Umbraco's CMS. The UI updates responsively to match the user's interactions, and the panel stays in sync with the map state.

Another critical aspect was the submission flow. Users could submit their own insect hotel via a built-in form in the side panel. I configured this form using Umbraco Forms, triggering a custom workflow that creates new content nodes inside the CMS. Submissions are then routed for approval through Umbraco's built-in moderation system. This gave the client a self-service, structured way to expand their map organically.

This project demonstrates my ability to deliver production-level features in a legacy tech stack, while still introducing modern, modular frontend patterns. It also highlights experience with CMS integrations, reusable component design, and performance-sensitive UI work — all crucial for real-world, user-facing web applications.
