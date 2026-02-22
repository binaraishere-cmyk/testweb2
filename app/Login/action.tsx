"use server";

import { revalidatePath } from "next/cache";

let users: { name: string; email: string }[] = [];

export async function getUsers() {
  return users;
}

export async function addUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;

  users.push({ name, email });


  revalidatePath("/login");
}

export async function logoutUser() {
  users = [];

  revalidatePath("/login");
}
