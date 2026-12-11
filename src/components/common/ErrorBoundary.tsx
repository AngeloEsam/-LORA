import { Component } from "react";
import type { ReactNode } from "react";

interface Props { children: ReactNode; fallback?: ReactNode }
interface State { failed: boolean }

/** Keeps a failing optional feature (e.g. WebGL) from taking down the page. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };
  static getDerivedStateFromError(): State {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
