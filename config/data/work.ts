export interface careerItem {
    startTime: String;
    endTime?: String;
    orgName: String
    href: String
    title: String;
    body: String;
}

export const career: careerItem[] = [
    {
        startTime: "April 2026",
        endTime: "Present",
        orgName: "Center for Developemnt of Advanced Computing (C-DAC)",
        href: "https://cdac.in/index.aspx?id=home",
        title: "Project Engineer - e-governance Division",
        body: "Worked on the modernization of the CRS platform for BIS, into a microservices architecture.",
    },
    {
        startTime: "July 2024",
        endTime: "June 2025",
        orgName: "Random Walk AI",
        href: "https://randomwalk.ai",
        title: "Junior Software Engineer",
        body: "Did backend stuff - AWS, Spring Boot, Spring Batch, Terraform, the whole alphabet soup. Kept the databases alive, wrangled some LLMs, even messed around with LangGraph; Python. I’m relatively new to this game, but I’m learning fast and breaking faster. That’s progress, people!",
    },
    {
        startTime: "April 2024",
        endTime: "June 2024",
        orgName: "Random Walk AI",
        href: "https://randomwalk.ai",
        title: "Software Engineering Intern",
        body: "Worked on technologies like Flutter, Python, GCP, Java, and Spring Boot. First job, first time for everything",
    },
];
