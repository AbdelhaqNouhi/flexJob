import { Link, Outlet } from "react-router";
import { BriefcaseBusiness } from "lucide-react";

export default function AuthLayout() {
    return (
        <main className="flex min-h-screen flex-col bg-background">
            <header className="p-6">
                <Link to="/" className="inline-flex items-center gap-2">
                    <BriefcaseBusiness className="size-6 text-primary" />

                    <span className="text-xl font-bold">
                        FlexJob
                    </span>
                </Link>
            </header>

            <div className="flex flex-1 items-center justify-center px-4 py-10">
                <div className="w-full max-w-md">
                    <Outlet />
                </div>
            </div>

            <footer className="p-6 text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} FlexJob. All rights reserved.
            </footer>
        </main>
    );
}