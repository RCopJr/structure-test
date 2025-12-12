import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
    return (
        <div className="flex flex-col gap-5 max-w-sm">
            <Button asChild>
                <Link href="route1/">Go to route 1</Link>
            </Button>
            <Button asChild>
                <Link href="route2/">Go to route 2</Link>
            </Button>
        </div>
    );
}
