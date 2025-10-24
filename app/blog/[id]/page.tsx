"use client"

import BlogPostPage from "../../../components/BlogPostPage"
import { use } from "react"

export default function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const postId = Number.parseInt(id, 10)

  return <BlogPostPage postId={postId} />
}
