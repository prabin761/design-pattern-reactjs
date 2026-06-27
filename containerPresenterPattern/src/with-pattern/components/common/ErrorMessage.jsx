import React from 'react'

function ErrorMessage({title,message,onRetry}) {
  return (
    <div>
      <h3> {title} </h3>
      <p>{message}</p>
      <button onClick={onRetry}>Try again</button>
    </div>
  )
}

export default ErrorMessage
