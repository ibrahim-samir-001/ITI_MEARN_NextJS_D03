import { dbConnection } from "@/app/_lib/dbconnection";
import { todoModel } from "@/app/_lib/models/todo";
import { authenticate } from "@/app/_lib/authMiddleware";

export async function GET(req, { params }) {
  await dbConnection();
  const { id } = await params;
  const user = authenticate(req);
  if (!user)
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });

  try {
    const todo = await todoModel.findOne({ _id: id, user: user.id });
    if (!todo)
      return new Response(JSON.stringify({ message: "Not found" }), {
        status: 404,
      });

    return new Response(JSON.stringify(todo), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ message: "Server error" }), {
      status: 500,
    });
  }
}

export async function PUT(req, { params }) {
  await dbConnection();
  const { id } = await params;
  const user = authenticate(req);
  if (!user)
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });

  const body = await req.json();

  try {
    const updatedTodo = await todoModel.findOneAndUpdate(
      { _id: id, user: user.id },
      body, // include description if present in request
      { new: true }
    );

    if (!updatedTodo)
      return new Response(JSON.stringify({ message: "Not found" }), {
        status: 404,
      });

    return new Response(
      JSON.stringify({ message: "Updated successfully", data: updatedTodo }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ message: "Error updating" }), {
      status: 500,
    });
  }
}

export async function DELETE(req, { params }) {
  await dbConnection();
  const { id } = await params;
  const user = authenticate(req);
  if (!user)
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });

  try {
    const deletedTodo = await todoModel.findOneAndDelete({
      _id: id,
      user: user.id,
    });

    if (!deletedTodo)
      return new Response(JSON.stringify({ message: "Not found" }), {
        status: 404,
      });

    return new Response(JSON.stringify({ message: "Deleted successfully" }), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ message: "Error deleting" }), {
      status: 500,
    });
  }
}
