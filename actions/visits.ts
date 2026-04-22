"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createVisit(siteId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.email) redirect("/login");

  const count = parseInt(formData.get("count") as string);
  const date = formData.get("date") as string;

  await prisma.visit.create({
    data: {
      count,
      date: new Date(date),
      siteId,
    },
  });

  revalidatePath(`/dashboard/sites/${siteId}`);
}
