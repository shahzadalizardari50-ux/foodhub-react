
import { Component } from "react";
import { Link } from "react-router";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, info) {
    console.error("FoodHub Error:", error);
    console.error("Component Stack:", info.componentStack);
  }

  handleRetry = () => {
    this.setState({
      hasError: false
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[80vh] bg-gray-950 text-white flex items-center justify-center px-5 py-10">

          <div
            role="alert"
            className="max-w-xl w-full bg-gray-900 border border-gray-800 rounded-2xl shadow-xl p-8 md:p-12 text-center"
          >

            <div className="w-24 h-24 mx-auto bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mb-6">
              <span className="text-5xl" aria-hidden="true">
                ⚠️
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Oops! Something went wrong.
            </h1>

            <p className="text-gray-400 leading-relaxed mb-3">
              We encountered an unexpected problem while
              displaying this page.
            </p>

            <p className="text-gray-500 mb-8">
              Please try again or return to the homepage.
            </p>

            <div className="flex flex-wrap justify-center gap-3">

              <button
                onClick={this.handleRetry}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Try Again
              </button>

              <Link
                to="/"
                onClick={this.handleRetry}
                className="border border-gray-600 hover:bg-gray-800 px-6 py-3 rounded-lg font-semibold transition"
              >
                Back to Home
              </Link>

            </div>

            <button
              onClick={this.handleReload}
              className="text-gray-400 hover:text-orange-500 mt-6 text-sm underline"
            >
              Reload Website
            </button>

            <div className="border-t border-gray-800 mt-8 pt-5">
              <h2 className="text-orange-500 font-bold text-xl">
                FoodHub
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Error Recovery System
              </p>
            </div>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
