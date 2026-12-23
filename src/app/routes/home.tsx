import { Button } from "@/components/ui/button";

export default function Home() {
    return (
        <main className="min-h-screen bg-background p-8 text-foreground">
            <div className="mx-auto max-w-3xl space-y-6">

                <h1 className="text-4xl font-bold">
                    Welcome to FlexJob
                </h1>

                <p className="text-muted-foreground">
                    Find your next opportunity.
                </p>

                <div className="rounded-lg border border-border bg-card p-6">
                    <h2 className="text-xl font-semibold">
                        Design System
                    </h2>

                    <p className="mt-2 text-muted-foreground">
                        Our semantic design tokens are working.
                    </p>

                    <Button className="mt-5">
                        Get Started
                    </Button>
                </div>

                <Button variant="outline">
                    Cancel
                </Button>

                <Button variant="destructive">
                    Delete
                </Button>

                <Button size="lg">
                    Create Account
                </Button>

            </div>
        </main>
    );
}
