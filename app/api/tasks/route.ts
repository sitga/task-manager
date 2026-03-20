import { NextRequest, NextResponse } from "next/server";
import { getTasks, createTask } from "@/app/services/taskService";
import { TaskFilters } from "@/app/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: TaskFilters = {
      status: (searchParams.get("status") as TaskFilters["status"]) || "ALL",
      priority: (searchParams.get("priority") as TaskFilters["priority"]) || "ALL",
      sortBy: (searchParams.get("sortBy") as TaskFilters["sortBy"]) || "createdAt",
      sortOrder: (searchParams.get("sortOrder") as TaskFilters["sortOrder"]) || "desc",
    };

    const tasks = await getTasks(filters);
    return NextResponse.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return NextResponse.json(
      { error: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || body.title.trim() === "") {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const task = await createTask({
      title: body.title,
      description: body.description,
      status: body.status,
      priority: body.priority,
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    console.error("Error creating task:", error);
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 }
    );
  }
}
