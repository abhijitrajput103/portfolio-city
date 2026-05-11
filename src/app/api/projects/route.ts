import { NextRequest, NextResponse } from "next/server";

import {
  DatabaseConnectionError,
  connectDatabase,
} from "@/shared/lib/database";

import {
  createProject,
  getAllProjects,
} from "@/features/project/services/project.service";

import {
  createProjectSchema,
} from "@/features/project/validations/project.validation";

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
    console.error("GET Projects Error:", error);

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

export async function POST(request: NextRequest) {
  try {
    await connectDatabase();

    const body = await request.json();

    const validatedData =
      createProjectSchema.parse(body);

    const newProject = await createProject({
      ...validatedData,
      techStack: validatedData.techStack || [],
      featured: validatedData.featured ?? false,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Project created successfully",
        data: newProject,
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    console.error("POST Project Error:", error);

    if (error instanceof DatabaseConnectionError) {
      return NextResponse.json(
        {
          success: false,
          message: "Project database is currently unavailable",
        },
        {
          status: 503,
        }
      );
    }

    if (error.name === "ZodError") {
      return NextResponse.json(
        {
          success: false,
          errors: error.errors,
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create project",
      },
      {
        status: 500,
      }
    );
  }
}