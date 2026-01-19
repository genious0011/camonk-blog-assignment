import { useState } from "react"
import { BlogDetail } from "./components/BlogDetail"
import { BlogList } from "./components/BlogList"
import { CreateBlogForm } from "./components/CreateBlogForm"

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">CA Monk Blog</h1>
        <button
          className="px-4 py-2 rounded bg-black text-white text-sm"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? "Show Blogs" : "New Blog"}
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <BlogList
            onSelect={(id) => {
              setSelectedId(id)
              setShowForm(false)
            }}
          />
        </div>
        <div>
          {showForm ? (
            <CreateBlogForm onCreated={() => setShowForm(false)} />
          ) : selectedId ? (
            <BlogDetail id={selectedId} />
          ) : (
            <p className="text-sm text-gray-500">
              Select a blog from the left to view details.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
