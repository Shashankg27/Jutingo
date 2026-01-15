import { db } from "@/db"
import { users } from "@/db/schema"
import bcrypt from "bcrypt"

export async function POST(req: Request) {
  const { email, password } = await req.json()

  const hash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ email, passwordHash: hash })

  return Response.json({ ok: true })
}
