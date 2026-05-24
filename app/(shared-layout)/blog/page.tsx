
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import Link from "next/link"
import Image from 'next/image'
import { fetchQuery } from "convex/nextjs"
import { api } from "@/convex/_generated/api"
import { Suspense } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { Metadata } from "next"
import { connection } from "next/server"
import { cacheLife, cacheTag } from "next/cache"

/*xport const dynamic="force-static";
export const revalidate = 60; */

export const metadata : Metadata = {
  title: "Blog",
  description: "Read our latest articles and insights",
  category: "Blogs",
  authors:[{name:"Emiliano Escobar"}]
}


export default function BlogPage() {

  return (
    <div className="py-12">
      <div className="text-center pb-12">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Our Blog</h1>
        <p className="text-xl text-muted-foreground pt-4 max-w-2xl mx-auto">Insights, thoughts, trends</p>
      </div>
      <Suspense fallback={ <SkeletonLoadingUi/>}>
        <LoadBlogList />
      </Suspense>

    </div>
  )
}


async function LoadBlogList() {
  /*await new Promise((resolve) => setTimeout(resolve, 3000));*/
  "use cache";
  cacheLife("hours");
  cacheTag('blog');
  const data = await fetchQuery(api.posts.getPosts);

  return (
    <div className=" grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
      {data?.map((post) => (
        <Card key={post._id}>
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={post.imageUrl ?? "https://images.unsplash.com/photo-1543306983-a562d8739781?w=620&auto=format&fit=crop&q=60&ixlib=rb-4.1.0"}
              alt="Image"
              fill
              className="rounded-t-lg object-cover"
              loading="eager"
            />
          </div>
          <CardContent>
            <Link href={`/blog/${post._id}`}>
              <h1 className="text-xl font-semibold hover:text-primary">{post.title}</h1>
            </Link>
            <p className="text-muted-foreground line-clamp-3">{post.body}</p>
          </CardContent>
          <CardFooter>
            <Link className={buttonVariants({ className: "w-full" })} href={`/blog/${post._id}`}>Read More</Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  )

}

function SkeletonLoadingUi() {
  return (
    <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3">
      {[...Array(3)].map((_, i) => (
        <div className="flex flex-col space-y-3" key={i}>
          <Skeleton className="h-48 w-full rounded-2xl"/>
          <div className="space-y-2 flex flex-col">
            <Skeleton className="h-6 w-3/4"/>
            <Skeleton className="h-4 w-full"/>
            <Skeleton className="h-2 w-2/3"/>
          </div>
        </div>
      ))}
    </div>
  )
}