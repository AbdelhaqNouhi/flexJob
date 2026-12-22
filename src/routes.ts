import {
    type RouteConfig,
    index,
    layout,
    route,
} from "@react-router/dev/routes";

export default [
    layout("./layouts/public-layout.tsx", [
        index("./routes/home.tsx"),
        // route("jobs", "./routes/jobs/jobs.tsx"),
        // route("jobs/:jobId", "./routes/jobs/job-details.tsx"),
    ]),

    // layout("./layouts/auth-layout.tsx", [
    //     route("login", "./routes/auth/login.tsx"),
    //     route("register", "./routes/auth/register.tsx"),
    // ]),

    // route("dashboard", "./layouts/dashboard-layout.tsx", [
    //     index("./routes/dashboard/dashboard.tsx"),
    //     route(
    //         "applications",
    //         "./routes/dashboard/applications.tsx",
    //     ),
    //     route(
    //         "settings",
    //         "./routes/dashboard/settings.tsx",
    //     ),
    // ]),

    // route("profile", "./routes/profile.tsx"),
] satisfies RouteConfig;