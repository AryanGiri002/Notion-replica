"use client"

import { useScrollTop } from "@/hooks/use-scroll-top"
import { ModeToggle } from "@/components/mode-toggle"
import { cn } from "@/lib/utils"
import { Logo } from "./logo"
import { useConvexAuth } from "convex/react"
import { SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/spinner"
import Link from "next/link"

export const Navbar = () => {
    const { isAuthenticated, isLoading } = useConvexAuth()
    const scrolled = useScrollTop()

    return (
        <div className={cn(
            "z-50 bg-background fixed top-0 flex items-center w-full px-6 py-4 dark:bg-[#121212]",
            scrolled && "border-b shadow-sm"
        )}>
            <Logo />
            <div className="md:ml-auto md:justify-end justify-between w-full flex items-center gap-x-2">
                {isLoading && (
                    <Spinner />
                )}
                {!isAuthenticated && !isLoading && (
                    <>
                       <SignInButton mode="modal">
                            <Button variant="ghost" size="sm">
                                Log In
                            </Button>
                        </SignInButton> 
                       <SignUpButton mode="modal">
                            <Button size="sm" className="hidden sm:inline-flex">
                                Sign Up
                            </Button>
                        </SignUpButton> 
                    </>
                )}
                {isAuthenticated && !isLoading && (
                    <>
                        <Button variant='ghost' size="sm" asChild>
                            <Link href="/documents">
                                Take Notes
                            </Link>
                        </Button>
                        <UserButton
                            afterSignOutUrl="/"
                        />
                    </>
                )}
                <ModeToggle />
            </div>
        </div>
    )
}