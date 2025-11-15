import React, { useState } from 'react'

const SearchInterface = ({ onSearch, loading }) => {
  const [imageUrl, setImageUrl] = useState('')
  const [activeTab, setActiveTab] = useState('url')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (imageUrl) {
      onSearch(imageUrl)
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setImageUrl(event.target.result)
        onSearch(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex border-b mb-4">
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'url' 
              ? 'border-b-2 border-blue-500 text-blue-600' 
              : 'text-gray-600'
          }`}
          onClick={() => setActiveTab('url')}
        >
          Image URL
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === 'upload' 
              ? 'border-b-2 border-blue-500 text-blue-600' 
              : 'text-gray-600'
          }`}
          onClick={() => setActiveTab('upload')}
        >
          File Upload
        </button>
      </div>

      {activeTab === 'url' && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading || !imageUrl}
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed"
          >
            {loading ? 'Searching...' : 'Find Similar Products'}
          </button>
        </form>
      )}

      {activeTab === 'upload' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {loading && (
            <div className="text-center text-gray-600">Searching for similar products...</div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchInterface