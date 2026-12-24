import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

import {
    BriefcaseBusiness,
    LayoutDashboard,
    UserRound,
    Settings,
    LogOut,
    Menu,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/Button";

const sidebarLinks = [
    {
        label: "Dashboard",
        to: "/dashboard",
        icon: LayoutDashboard,
        end: true,
    },
    {
        label: "My Profile",
        to: "/profile",
        icon: UserRound,
    },
];

export default function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background text-foreground">

            {sidebarOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-16 items-center justify-between border-b border-border px-6">
                    <Link to="/dashboard" className="flex items-center gap-2">
                        <BriefcaseBusiness className="size-6 text-primary" />

                        <span className="text-xl font-bold">FlexJob</span>
                    </Link>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close sidebar"
                    >
                        <X className="size-5" />
                    </Button>
                </div>

                <nav className="flex-1 space-y-1 p-4">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Workspace
                    </p>

                    {sidebarLinks.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                                        ? "bg-accent text-accent-foreground"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    }`
                                }
                            >
                                <Icon className="size-4" />
                                {item.label}
                            </NavLink>
                        );
                    })}

                    <div className="my-4 border-t border-border" />

                    <Link
                        to="/"
                        className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                        <BriefcaseBusiness className="size-4" />
                        Browse Jobs
                    </Link>
                </nav>

                <div className="border-t border-border p-4">
                    <Link
                        to="/login"
                        className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                        <LogOut className="size-4" />
                        Sign out
                    </Link>
                </div>
            </aside>

            <div className="min-h-screen lg:pl-64">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6">

                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open sidebar"
                        >
                            <Menu className="size-5" />
                        </Button>

                        <h1 className="text-sm font-semibold sm:text-base">
                            My Workspace
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Settings"
                        >
                            <Settings className="size-5" />
                        </Button>

                        <div className="flex size-9 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                            U
                        </div>
                    </div>
                </header>
                <main className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}