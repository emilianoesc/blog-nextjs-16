"use server"

import z from "zod"
import { postSchema } from "./schemas/blog"
import { api } from "@/convex/_generated/api"
import { redirect } from "next/navigation"
import { fetchAuthMutation, getToken } from "@/lib/auth-server"
import { revalidatePath, updateTag } from "next/cache"


export async function createBlogAction(values: z.infer<typeof postSchema>) {

  try {
    const parsed = postSchema.safeParse(values)

    if (!parsed.success) {
      throw new Error("Something went wrong")
    }

    const imageUrl = await fetchAuthMutation(api.posts.generateImageUploadUrl, {});
    const uploadResult = await fetch(imageUrl, {
      method: "POST",
      headers: {
        "Content-Type": parsed.data.image.type,
      },
      body: parsed.data.image,
    });

    if (!uploadResult.ok) {
      return {
        error: "Failed to upload image"
      }
    }

    const { storageId } = await uploadResult.json();

    await fetchAuthMutation(api.posts.createPost, {
      title: parsed.data.title,
      body: parsed.data.content,
      imageStorageId: storageId,
    });

  } catch (e) {
    throw new Error(e as string)
  }

  updateTag("blog");
  /*If you use cached components dont use
  revalidatePath("/");*/

  return redirect("/");
}