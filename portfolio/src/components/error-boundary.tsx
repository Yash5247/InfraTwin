"use client";

import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

type Props = { children: ReactNode; fallbackTitle?: string };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-6">
          <p className="text-sm font-medium text-slate-100">
            {this.props.fallbackTitle ?? "This interactive panel failed to load"}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            The rest of the case study remains available. Reload this section to
            try again.
          </p>
          <Button
            className="mt-4"
            variant="secondary"
            onClick={() => this.setState({ hasError: false })}
          >
            Retry
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
