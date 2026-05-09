import { NextResponse } from "next/server";

import { connectDatabase } from "@/shared/lib/database";

import { getAllProjects } from "@/features/project/services/project.service";

export async function GET() {
  try {
    await connectDatabase();

    const projects = await getAllProjects();

    return NextResponse.json(
      {
        success: true,
        count: projects.length,
        data: projects,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Fetch Projects Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch projects",
      },
      {
        status: 500,
      }
    );
  }
}