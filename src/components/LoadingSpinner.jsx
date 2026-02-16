import React from 'react'
import Header from './layout/Header'
function LoadingSpinner() {
  return (
    <div>
      <Header />
      <div className="d-flex flex-column justify-content-center align-items-center vh-100 mt-5">
        <div className="spinner-border text-dark mb-3" role="status"></div>
        <p>Loading movies...</p>
      </div>
    </div>
  )
}

export default LoadingSpinner
