import { Link, NavLink, Outlet } from "react-router";
import { BriefcaseBusiness, Menu, Search } from "lucide-react";

import { Button } from "@/components/ui/Button";

const navigation = [
    { label: "Home", to: "/" },
    { label: "Find Jobs", to: "/jobs" },
];

export default function PublicLayout() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    <Link to="/" className="flex items-center gap-2">
                        <BriefcaseBusiness className="size-6 text-primary" />

                        <span className="text-xl font-bold tracking-tight">
                            FlexJob
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-8 md:flex">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === "/"}
                                className={({ isActive }) =>
                                    `text-sm font-medium transition-colors ${isActive
                                        ? "text-primary"
                                        : "text-muted-foreground hover:text-foreground"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" aria-label="Search jobs">
                            <Search className="size-4" />
                        </Button>

                        <div className="hidden items-center gap-2 sm:flex">
                            <Link
                                to="/login"
                                className="inline-flex h-10 items-center rounded-md px-4 text-sm font-medium hover:bg-accent"
                            >
                                Sign in
                            </Link>

                            <Link
                                to="/register"
                                className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                            >
                                Get Started
                            </Link>
                        </div>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu className="size-5" />
                        </Button>
                    </div>
                </div>
            </header>

            <main>
                <Outlet />
            </main>

            <footer className="border-t border-border">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                    <p>© {new Date().getFullYear()} FlexJob. All rights reserved.</p>

                    <p>Find opportunities. Build your future.</p>
                </div>
            </footer>
        </div>
    );
}