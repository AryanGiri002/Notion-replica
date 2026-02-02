import Image from "next/image";

export const Heroes = () => {
    return (
        <div className="flex flex-col items-center justify-center max-w-4xl h-[250px] w-[800px] bg-transparent">
            <div className="flex items-center">
                <div className="relative w-[400px] h-[250px] lg:w-[800px] lg:h-[250px] md:h-[250px] md:w-[600px]">
                    <Image
                        src="/hero.png"
                        fill
                        className="object-contain dark:hidden"
                        alt="main"
                    />
                    <Image
                        src="/hero-dark.png"
                        fill
                        className="object-contain hidden dark:block"
                        alt="main"
                    />
                </div>
            </div>
        </div>
    )
}