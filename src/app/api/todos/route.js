import { dbConnection } from "@/app/_lib/dbconnection";
import { todoModel } from "@/app/_lib/models/todo";
import { authenticate } from "@/app/_lib/authMiddleware";
import { validationSchema } from "./schema";

export async function GET(request) {
  await dbConnection();
  const user = authenticate(request);
  if (!user)
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });

  try {
    const todos = await todoModel
      .find({ user: user.id })
      .sort({ createdAt: -1 });
    return new Response(JSON.stringify({ data: todos }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ message: "Error fetching todos" }), {
      status: 500,
    });
  }
}

export async function POST(request) {
  await dbConnection();
  const user = authenticate(request);
  if (!user)
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });

  const body = await request.json();

  try {
    const validation = validationSchema.safeParse(body);
    if (!validation.success) {
      return new Response(JSON.stringify({ message: "Invalid Data" }), {
        status: 422,
      });
    }

    // Pass ...body to include description, title, and status
    const newTodo = await todoModel.create({ ...body, user: user.id });
    return new Response(JSON.stringify({ data: newTodo }), { status: 201 });
  } catch (error) {
    return new Response(JSON.stringify({ message: "Error creating todo" }), {
      status: 500,
    });
  }
}
