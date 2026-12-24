import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

interface SeparatorProps extends ComponentProps<"div"> {
    orientation?: "horizontal" | "vertical";
    decorative?: boolean;
}

export function Separator({
    className,
    orientation = "horizontal",
    decorative = true,
    ...props
}: SeparatorProps) {
    return (
        <div
            role={decorative ? "none" : "separator"}
            aria-orientation={decorative ? undefined : orientation}
            data-orientation={orientation}
            className={cn(
                "shrink-0 bg-border",
                orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
                className,
            )}
            {...props}
        />
    );
}