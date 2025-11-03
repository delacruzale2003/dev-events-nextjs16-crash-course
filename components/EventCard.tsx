import Image from "next/image";
import Link from "next/link";


interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({ title, image, slug, location, date, time
}: Props) => {

    return (
        <Link href={`/events/${slug}`} id="event-card" className="">
            <Image src={image} alt={image} className="poster" width={410} height={300} />

            <div className="flex flex-row gap-2">
                <Image src="/icons/pin.svg" alt="location-pin" width={16} height={16} />
                <p>{location}</p>

            </div>


            <p className="title">{title}</p>
            <p>{slug}</p>
            <div className="datetime">
                <div className="">
                    <div className="flex flex-row gap-2">
                        <Image src="/icons/calendar.svg" alt="location-pin" width={16} height={16} />
                        <p>{date}</p>
                        
                    </div>
                </div>
                <div className="">
                    <div className="flex flex-row gap-2">
                        <Image src="/icons/clock.svg" alt="location-pin" width={16} height={16} />
                        
                        <p>{time}</p>
                    </div>
                </div>

            </div>

        </Link>
    )
}

export default EventCard