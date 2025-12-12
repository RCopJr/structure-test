"use client";

import { Button } from "@/components/ui/button";

export default function Route1Btn() {
    //Any functionalit for this button goes in this component
    const handleClick = () => {
        console.log("This is what happens when you click route 1 button")
    }
    return (
        <Button onClick={handleClick}>
            Perform this action on route 1
        </Button>
    );
}
