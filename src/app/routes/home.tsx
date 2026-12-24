import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Home() {
    return (
        <main className="min-h-screen bg-background p-8 text-foreground">
            <div className="mx-auto max-w-2xl space-y-8">

                <section className="space-y-2">
                    <h1 className="text-3xl font-bold">FlexJob UI</h1>
                    <p className="text-muted-foreground">
                        Shared component library.
                    </p>
                </section>

                <Separator />

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold">Buttons</h2>

                    <div className="flex flex-wrap gap-3">
                        <Button>Default</Button>
                        <Button variant="secondary">Secondary</Button>
                        <Button variant="outline">Outline</Button>
                        <Button variant="ghost">Ghost</Button>
                        <Button variant="destructive">Delete</Button>
                        <Button variant="link">Link</Button>
                    </div>
                </section>

                <Separator />

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold">Badges</h2>

                    <div className="flex flex-wrap gap-3">
                        <Badge>Featured</Badge>
                        <Badge variant="success">Active</Badge>
                        <Badge variant="warning">Pending</Badge>
                        <Badge variant="danger">Closed</Badge>
                        <Badge variant="outline">Full-time</Badge>
                    </div>
                </section>

                <Separator />

                <Card>
                    <CardHeader>
                        <CardTitle>Join FlexJob</CardTitle>
                        <CardDescription>
                            Create your account to discover opportunities.
                        </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                            />
                        </div>
                    </CardContent>

                    <CardFooter>
                        <Button className="w-full">
                            Create Account
                        </Button>
                    </CardFooter>
                </Card>

            </div>
        </main>
    );
}