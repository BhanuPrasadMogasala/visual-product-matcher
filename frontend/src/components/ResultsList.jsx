import React, { useState } from 'react'

const ResultsList = ({ results, loading }) => {
  const [similarityFilter, setSimilarityFilter] = useState(0)

  const filteredResults = results.filter(
    product => product.similarity_score >= similarityFilter
  )

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <p className="mt-2 text-gray-600">Finding similar products...</p>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Upload an image to find similar products
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Similar Products</h2>
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-600">Min Similarity:</label>
          <select
            value={similarityFilter}
            onChange={(e) => setSimilarityFilter(parseFloat(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1"
          >
            <option value={0}>Any</option>
            <option value={0.7}>70%+</option>
            <option value={0.8}>80%+</option>
            <option value={0.9}>90%+</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResults.map((product) => (
          <div key={product.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-2">{product.category}</p>
              <p className="text-gray-800 font-medium mb-2">${product.price}</p>
              <p className="text-gray-500 text-sm mb-3">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className={`text-sm font-medium ${
                  product.similarity_score > 0.8 ? 'text-green-600' : 
                  product.similarity_score > 0.6 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  Similarity: {(product.similarity_score * 100).toFixed(1)}%
                </span>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredResults.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No products match the current similarity filter
        </div>
      )}
    </div>
  )
}

export default ResultsList