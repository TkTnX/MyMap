import { CalendarDays, MapIcon, Settings } from "lucide-react";

export const NAVBAR_ITEMS = [
    {
        icon: <MapIcon />,
        href: '/',
    },
    {
        icon: <CalendarDays />,
        href: "/visites"
    },
    {
        icon: <Settings />,
        href: "/settings"
    }
]