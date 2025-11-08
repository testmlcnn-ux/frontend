import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className='min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg p-4'>
          <div className='max-w-md w-full bg-white dark:bg-dark-card rounded-lg shadow-lg p-6 text-center'>
            <h1 className='text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4'>Something went wrong</h1>
            <p className='text-gray-600 dark:text-gray-400 mb-4'>
              The application encountered an error. Please refresh the page or contact support if the problem persists.
            </p>
            <button
              onClick={() => window.location.reload()}
              className='bg-primary dark:bg-accent text-white px-6 py-2 rounded-lg hover:bg-primary/90 dark:hover:bg-accent/90 transition-colors'
            >
              Refresh Page
            </button>
            {this.state.error && (
              <details className='mt-4 text-left'>
                <summary className='cursor-pointer text-sm text-gray-500 dark:text-gray-400'>Error Details</summary>
                <pre className='mt-2 text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-auto'>
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary

