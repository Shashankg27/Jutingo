import { db } from "@/db"
import { users } from "@/db/schema"
import bcrypt from "bcrypt"
import { eq } from "drizzle-orm"

export async function POST(req: Request) {
  const { email, password } = await req.json()

  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
  })

  if (!user) return new Response("Invalid credentials", { status: 401 })

  const match = await bcrypt.compare(password, user.passwordHash)
  if (!match) return new Response("Invalid credentials", { status: 401 })

  // create session cookie here later
  return Response.json({ ok: true })
}
