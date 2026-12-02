export type Role = {
    when: string;
    title: string;
    org: string;
    orgSuffix?: string;
    body: string;
};

export const experience: Role[] = [
    {
        when: "Aug 2025 — 2026",
        title: "Research Intern",
        org: "UMD CPSE",
        orgSuffix: ", Clark School of Engineering",
        body: "Designed the board-sensing and control hardware for Magic Gambit v2, a robotic chess system. Built a 64-sensor Hall-effect board and a custom ESP32 controller PCB in KiCad, and an ESP-NOW link from the controller to the robotic arm. The sensor board worked on first power-up and scans the full board at 10 Hz.",
    },
    {
        when: "Jan — May 2026",
        title: "Computer Engineering Participant",
        org: "NASA L'SPACE",
        orgSuffix: " Mission Concept Academy",
        body: "Took a space mission concept through Preliminary Design Review with a multidisciplinary team. Wrote systems, science, and operations documentation to NASA standards.",
    },
    {
        when: "Jun — Aug 2025",
        title: "Hardware/Software Engineer",
        org: "UMD CPSE",
        orgSuffix: " Summer Program",
        body: "Built ICantSee, an assistive device that uses computer vision and haptic feedback to help visually impaired users sense obstacles. I was asked to stay on as a research intern afterward.",
    },
    {
        when: "Jan 2023 — now",
        title: "Founder, Full-Stack Developer",
        org: "Nessimworks",
        body: "Websites and web apps for small-business and nonprofit clients, built with React, Next.js, and PostgreSQL. I'm the sole developer of destatehousing.com, the Delaware State Housing Authority's public site.",
    },
];
