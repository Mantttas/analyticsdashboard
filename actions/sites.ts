"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createSite(formData: FormData) {
  const session = await auth();
  if (!session?.user?.email) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) redirect("/login");

  const name = formData.get("name") as string;
  const url = formData.get("url") as string;

  await prisma.site.create({
    data: {
      name,
      url,
      userId: user.id,
    },
  });

  revalidatePath("/dashboard");
}

export async function deleteSite(siteId: string) {
  const session = await auth();
  if (!session?.user?.email) redirect("/login");

  await prisma.site.delete({
    where: { id: siteId },
  });

  revalidatePath("/dashboard");
}
