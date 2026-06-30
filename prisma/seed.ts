import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("ChangeMe123!", 10);

  const jamie = await prisma.user.upsert({
    where: { email: "jamie.ramskill@outlook.com" },
    update: {},
    create: {
      name: "Jamie Ramskill",
      email: "jamie.ramskill@outlook.com",
      passwordHash,
      role: "admin",
      animationMode: "full",
    },
  });

  await prisma.project.createMany({
    data: [
      {
        ownerId: jamie.id,
        title: "TestHub",
        description:
          "This site — a private, login-gated command center with an AI chat, file storage, and a project showcase.",
        category: "Web",
        tags: "Next.js,TypeScript,Tailwind",
        status: "active",
        link: null,
      },
      {
        ownerId: jamie.id,
        title: "Sample Creative Project",
        description: "Placeholder entry — replace with one of your own creative or non-dev projects.",
        category: "Creative",
        tags: "Design",
        status: "complete",
        link: null,
      },
    ],
    skipDuplicates: true,
  });

  console.log("Seed complete.");
  console.log("Login with: jamie.ramskill@outlook.com / ChangeMe123!");
  console.log("Change this password immediately from Settings after first login.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
