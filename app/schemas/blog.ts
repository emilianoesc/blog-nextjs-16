import z from "zod"

export const postSchema = z.object({
  title: z.string().min(3).max(65),
  content: z.string().min(10).max(1000),
  image: z.instanceof(File),
})

/*
export const commentSchema = z.object({
  content: z.string().min(3).max(1000),
})

export const replySchema = z.object({
  content: z.string().min(3).max(1000),
})
  */