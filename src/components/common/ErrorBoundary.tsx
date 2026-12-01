import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('PGStay ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F7F3] px-6 text-center text-[#1C2E24]">
          <div className="max-w-md rounded-3xl border border-[#DCE5DD] bg-white p-8 shadow-sm">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C4713B]">
              PGStay
            </p>
            <h1 className="mt-3 text-2xl font-extrabold">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-[#5C6A62]">
              An unexpected error occurred while rendering this view. Refresh the page or return home.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-full bg-[#223D2F] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#192F24]"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="rounded-full border border-[#DCE5DD] px-5 py-2.5 text-xs font-bold text-[#1C2E24] hover:bg-[#F2F6F3]"
              >
                Go Home
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
