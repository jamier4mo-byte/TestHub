import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id as string | undefined;
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const data: Record<string, string> = {};
  if (typeof body.name === "string" && body.name.trim()) data.name = body.name.trim();
  if (typeof body.animationMode === "string" && ["subtle", "full"].includes(body.animationMode)) {
    data.animationMode = body.animationMode;
  }

  const user = await prisma.user.update({ where: { id: userId }, data });
  return NextResponse.json({
    user: { name: user.name, email: user.email, animationMode: user.animationMode },
  });
}
