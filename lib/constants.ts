interface Event {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: Event[] = [
    {
        title: "Next.js Conference 2026",
        image: "/images/event1.png",
        slug: "nextjs-conf-2026",
        location: "San Francisco, CA",
        date: "March 15, 2026",
        time: "9:00 AM PST"
    },
    {
        title: "DevFest London 2026",
        image: "/images/event2.png",
        slug: "devfest-london-2026",
        location: "ExCeL London, UK",
        date: "April 22, 2026",
        time: "10:00 AM GMT"
    },
    {
        title: "React Summit Amsterdam",
        image: "/images/event3.png",
        slug: "react-summit-amsterdam-2026",
        location: "RAI Amsterdam, Netherlands",
        date: "May 10, 2026",
        time: "9:30 AM CEST"
    },
    {
        title: "Global AI Hackathon",
        image: "/images/event4.png",
        slug: "global-ai-hackathon-2026",
        location: "Virtual Event",
        date: "June 5-7, 2026",
        time: "48 Hours"
    },
    {
        title: "TypeScript Congress",
        image: "/images/event5.png",
        slug: "typescript-congress-2026",
        location: "Berlin, Germany",
        date: "July 18, 2026",
        time: "9:00 AM CEST"
    },
    {
        title: "Web Dev Masters Summit",
        image: "/images/event6.png",
        slug: "webdev-masters-2026",
        location: "Singapore",
        date: "August 25, 2026",
        time: "10:00 AM SGT"
    }
];