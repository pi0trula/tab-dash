import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: unknown };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: unknown): State {
    return { error };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    const { error } = this.state;

    if (!error) return this.props.children;

    return (
      <div className="min-h-dvh flex flex-col justify-center items-center gap-4">
        <h1 className="text-2xl font-bold">
          {error instanceof Error ? error.name : "Unknown error"}
        </h1>
        <p className="text-gray-500">
          {error instanceof Error ? error.message : "Unknown error"}
        </p>
        <code className="max-w-[40%] relative rounded bg-muted px-[0.3rem] py-[0.2rem] wrap-break-word font-mono text-sm font-semibold text-red-500">
          {error instanceof Error ? error.stack : "No stack trace available"}
        </code>
      </div>
    );
  }
}
