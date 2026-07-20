import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Panel } from "./panel";
import { cn } from "@/lib/utils";

export type TaskPriority = "alta" | "media" | "baixa";

export type Task = {
  title: string;
  time: string;
  priority: TaskPriority;
};

const priorityVariant: Record<TaskPriority, "priority-high" | "priority-medium" | "priority-low"> = {
  alta: "priority-high",
  media: "priority-medium",
  baixa: "priority-low",
};

const priorityLabel: Record<TaskPriority, string> = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

/** Single row for reminders / pipeline items: title, timestamp, priority chip. */
export function TaskRow({ task, className }: { task: Task; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-5 py-4 border-od-border/70",
        className
      )}
    >
      <div>
        <div className="mb-0.5 text-sm font-semibold text-od-text">{task.title}</div>
        <div className="text-xs text-od-text-3">{task.time}</div>
      </div>
      <Badge variant={priorityVariant[task.priority]}>{priorityLabel[task.priority]}</Badge>
    </div>
  );
}

/** Panel wrapping a list of task rows. */
export function TaskList({ tasks, className }: { tasks: Task[]; className?: string }) {
  return (
    <Panel className={cn("overflow-hidden", className)}>
      {tasks.map((task, i) => (
        <TaskRow key={i} task={task} className={i < tasks.length - 1 ? "border-b" : ""} />
      ))}
    </Panel>
  );
}
