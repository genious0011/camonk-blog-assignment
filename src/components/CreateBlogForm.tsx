import { useMutation, useQueryClient } from "@tanstack/react-query"
import { type FormEvent, useState } from "react"
import type { Blog } from "../types"

interface Props {
  onCreated: () => void
}

type NewBlog = Omit<Blog, "id">

export function CreateBlogForm({ onCreated }: Props) {
  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [coverImage, setCoverImage] = useState("")
  const [content, setContent] = useState("")

  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async (body: NewBlog) => {
      const res = await fetch("http://localhost:3001/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error("Failed to create blog")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] })
      onCreated()
    },
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    mutation.mutate({
      title,
      description,
      content,
      coverImage,
      category: category.split(",").map((c) => c.trim()),
      date: new Date().toISOString(),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border bg-white rounded-lg p-4 space-y-3"
    >
      <input
        className="w-full border rounded px-2 py-1 text-sm"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        className="w-full border rounded px-2 py-1 text-sm"
        placeholder="Categories (comma separated)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        className="w-full border rounded px-2 py-1 text-sm"
        placeholder="Cover image URL"
        value={coverImage}
        onChange={(e) => setCoverImage(e.target.value)}
      />
      <input
        className="w-full border rounded px-2 py-1 text-sm"
        placeholder="Short description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <textarea
        className="w-full border rounded px-2 py-1 text-sm min-h-[120px]"
        placeholder="Full content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button
        type="submit"
        className="px-4 py-2 rounded bg-black text-white text-sm"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? "Creating..." : "Create Blog"}
      </button>
      {mutation.error && (
        <p className="text-red-500 text-sm">Error creating blog</p>
      )}
    </form>
  )
}
