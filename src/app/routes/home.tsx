import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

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

                <div className="space-y-8">
                    <Label htmlFor="email">Email address</Label>

                    <Input
                        id="email"
                        type="email"
                        placeholder="name@example.com"
                    />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Find your next job</CardTitle>

                        <CardDescription>
                            Explore opportunities that match your skills.
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <p>Discover available opportunities.</p>
                    </CardContent>

                    <CardFooter>
                        <Button>Explore Jobs</Button>
                    </CardFooter>
                </Card>
            </div>
        </main>
    );
}
