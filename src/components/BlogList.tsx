import { useQuery } from "@tanstack/react-query"
import type { Blog } from "../types"

interface Props {
  onSelect: (id: number) => void
}

export function BlogList({ onSelect }: Props) {
  const { data, isLoading, error } = useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: async () => {
      const res = await fetch("http://localhost:3001/blogs")
      if (!res.ok) throw new Error("Failed to load blogs")
      return res.json()
    },
  })

  if (isLoading) return <p>Loading blogs...</p>
  if (error) return <p>Failed to load blogs.</p>
  if (!data) return null

  return (
    <div className="space-y-3">
      {data.map((blog) => (
        <div
          key={blog.id}
          className="border bg-white rounded-lg p-3 cursor-pointer hover:shadow"
          onClick={() => onSelect(blog.id)}  // yahi sahi hai
        >
          <p className="text-xs text-gray-500">
            {blog.category.join(" • ")}
          </p>
          <h2 className="font-semibold">{blog.title}</h2>
          <p className="text-sm text-gray-600 line-clamp-2">
            {blog.description}
          </p>
        </div>
      ))}
    </div>
  )
}
