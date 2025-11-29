import { dbConnection } from "@/app/_lib/dbconnection";
import { userModel } from "@/app/_lib/models/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export async function POST(request) {
  await dbConnection();
  try {
    const { name, email, password } = await request.json();

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return new Response(JSON.stringify({ message: "Email already exists" }), {
        status: 400,
      });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      name,
      email,
      password: hashedPass,
    });

    // Generate Token
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    return new Response(
      JSON.stringify({
        message: "SignUp successful",
        token,
        user: { id: newUser._id, name: newUser.name, email: newUser.email },
      }),
      { status: 201 }
    );
  } catch (error) {
    return new Response(JSON.stringify({ message: "Error signing up" }), {
      status: 500,
    });
  }
}
