import GeneralBtn from "@/components/GeneralBtn";

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="flex flex-col max-w-sm gap-2">
            <GeneralBtn />
            {children}
        </div>
    );
}
