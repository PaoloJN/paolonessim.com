export type Course = {
    /** Optional catalog code, shown above the course name when present. */
    code?: string;
    name: string;
    cat: "ee" | "cs" | "math" | "phys";
    status: "done" | "current" | "planned";
};

export const degree = {
    when: "Expected May '27",
    title: "AS Computer Engineering, AA Computer Science",
    org: "Montgomery College",
    orgSuffix: ", Germantown",
    body: "Dean's List, Phi Theta Kappa, Southern Management Leadership Program Scholar. Planning to transfer in Fall 2027 to the University of Maryland's B.S. in Cyber-Physical Systems Engineering at Shady Grove.",
};

export const courses: Course[] = [
    { name: "Intro to Engineering Design", cat: "ee", status: "done" },
    { name: "Digital Logic Design", cat: "ee", status: "current" },
    { name: "Computer Science I (Java)", cat: "cs", status: "done" },
    { name: "Computer Science II (Java)", cat: "cs", status: "done" },
    { name: "Discrete Structures", cat: "cs", status: "current" },
    { name: "Calculus I", cat: "math", status: "done" },
    { name: "Calculus II", cat: "math", status: "done" },
    { name: "General Chemistry for Engineers", cat: "phys", status: "done" },
    { name: "Physics I", cat: "phys", status: "current" },
];
