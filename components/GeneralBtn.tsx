"use client";

import { Button } from "@/components/ui/button";

export default function GeneralBtn() {
    //Any functionalit for this button goes in this component
    const handleClick = () => {
        console.log("This is what happens when you click on the general button")
    }
    return (
        <Button onClick={handleClick}>
            Perform this general action wherever this button is
        </Button>
    );
}

