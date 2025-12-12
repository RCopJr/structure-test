"use client";

import { Button } from "@/components/ui/button";

export default function Route2Btn() {
    //Any functionalit for this button goes in this component
    const handleClick = () => {
        console.log("This is what happens when you click route 2 button")
    }
    return (
        <Button onClick={handleClick}>
            Perfom this action on route 2
        </Button>
    );
}
