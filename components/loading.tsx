export default function Loading() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex space-x-2">
        <div className="h-4 w-4 bg-purple-600 rounded-full animate-bounce"></div>
        <div className="h-4 w-4 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
        <div className="h-4 w-4 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
      </div>
    </div>
  )
}

