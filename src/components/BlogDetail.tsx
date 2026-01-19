import { useQuery } from "@tanstack/react-query"

interface Props {
  id: number
}

export function BlogDetail({ id }: Props) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["blog", id],
    queryFn: async () => {
      const res = await fetch(`http://localhost:3001/blogs/${id}`)
      if (!res.ok) throw new Error("Failed to load blog")
      return res.json()
    },
    enabled: !!id,
  })

  if (!id) return <p>Select a blog from the left to view details</p>
  if (isLoading) return <p>Loading blog...</p>
  if (error) return <p>Failed to load blog.</p>
  if (!data) return <p>No blog found.</p>

  return (
    <div className="border bg-white rounded-lg p-4 space-y-3 max-h-[70vh] overflow-y-auto">
      {data.coverImage && (
        <div className="w-full max-h-[60px] overflow-hidden rounded">
          <img
            src={data.coverImage}
            className="w-full h-[60px] object-cover"
            alt={data.title}
          />
        </div>
      )}

      <p className="text-xs text-gray-500">
        {data.category.join(" • ")}
      </p>

      <h2 className="text-lg font-bold">{data.title}</h2>

      <p className="text-sm text-gray-600">{data.description}</p>

      <p className="text-sm whitespace-pre-wrap leading-relaxed">
        {data.content}
      </p>
    </div>
  )
}
