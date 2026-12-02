export type UsesEntry = { key: string; value: string };

export const uses: Record<string, UsesEntry[]> = {
    editor: [
        { key: "editor", value: "VS Code" },
        { key: "ai", value: "Claude Code" },
    ],
    shell: [
        { key: "shell", value: "zsh + oh-my-zsh" },
        { key: "term", value: "cmux" },
        { key: "mux", value: "tmux" },
    ],
    web: [
        { key: "stack", value: "Next.js · React · Tailwind" },
        { key: "lang", value: "TypeScript" },
        { key: "db", value: "PostgreSQL" },
        { key: "deploy", value: "Vercel · pnpm" },
    ],
    vision: [
        { key: "lang", value: "Python + uv" },
        { key: "stack", value: "OpenCV" },
        { key: "robotics", value: "ROS" },
    ],
    hardware: [
        { key: "mcu", value: "ESP32 · nRF52840" },
        { key: "tools", value: "KiCad · Fusion 360 · oscilloscope" },
        { key: "firmware", value: "C/C++ · PlatformIO · ESP-IDF" },
        { key: "fab", value: "JLCPCB · Bambu Studio for 3D prints" },
    ],
};
