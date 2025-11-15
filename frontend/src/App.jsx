import React, { useState } from 'react'
import axios from 'axios'
import SearchInterface from './components/SearchInterface'
import ResultsList from './components/ResultsList'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)

  const handleSearch = async (imageUrl) => {
    setLoading(true)
    setUploadedImage(imageUrl)
    try {
      const response = await axios.post('http://localhost:5000/api/search', { image_url: imageUrl })
      setResults(response.data.results)
    } catch (error) {
      console.error('Search error:', error)
      alert('Error performing search. Make sure backend is running on port 5000.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Visual Product Matcher
        </h1>
        
        <SearchInterface onSearch={handleSearch} loading={loading} />
        
        {uploadedImage && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4">Uploaded Image</h2>
            <img 
              src={uploadedImage} 
              alt="Uploaded" 
              className="max-w-md rounded-lg shadow-md mx-auto"
            />
          </div>
        )}
        
        <ResultsList results={results} loading={loading} />
      </div>
    </div>
  )
}

export default App