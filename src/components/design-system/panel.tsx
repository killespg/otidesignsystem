import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Base surface used across cards, panels, table wrappers and shells:
 * white/dark surface, 1px border, 16px radius, no default shadow.
 */
export function Panel({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-xl border border-od-border bg-od-surface",
        className
      )}
      {...props}
    />
  );
}
