"use client";

import React, { useState } from "react";
import { Play, Code, Check, Copy, Terminal } from "lucide-react";

interface CodePlaygroundProps {
  code: string;
  language?: string;
  onRunSuccess?: (output: string) => void;
}

export function CodePlayground({
  code: initialCode,
  language = "python",
  onRunSuccess,
}: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = async () => {
    setIsRunning(true);
    setOutput("Executing code in local sandbox environment...");
    try {
      // Call backend sandboxed execution endpoint or Pyodide sandbox fallback
      const res = await fetch("/api/v1/tools/run_code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });

      if (res.ok) {
        const data = await res.json();
        const resultText = data.stdout || data.output || "Execution completed with no stdout.";
        setOutput(resultText);
        onRunSuccess?.(resultText);
      } else {
        setOutput(`Execution failed with status ${res.status}.`);
      }
    } catch (err: any) {
      setOutput(`Execution error: ${err.message || err}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="my-4 rounded-lg border border-neutral-700 bg-neutral-900 overflow-hidden shadow-lg font-mono text-sm">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-neutral-800 px-4 py-2 text-xs text-neutral-300 border-b border-neutral-700">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-blue-400" />
          <span className="font-semibold uppercase text-neutral-200">{language}</span>
          <span className="text-neutral-500">| Sandbox IDE</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-700 hover:bg-neutral-600 transition text-neutral-200"
          >
            <Code className="h-3.5 w-3.5" />
            {isEditing ? "View" : "Edit"}
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-700 hover:bg-neutral-600 transition text-neutral-200"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-1 px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium transition shadow-sm"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {isRunning ? "Running..." : "Run"}
          </button>
        </div>
      </div>

      {/* Editor / Code Display */}
      {isEditing ? (
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full p-4 bg-neutral-950 text-neutral-100 focus:outline-none resize-y font-mono text-sm leading-relaxed"
          rows={Math.max(4, code.split("\n").length)}
        />
      ) : (
        <pre className="p-4 overflow-x-auto text-neutral-100 leading-relaxed">
          <code>{code}</code>
        </pre>
      )}

      {/* Terminal Output Drawer */}
      {output !== null && (
        <div className="border-t border-neutral-700 bg-black p-4 text-xs text-green-400 font-mono">
          <div className="flex items-center justify-between text-neutral-400 mb-1 border-b border-neutral-800 pb-1">
            <span>Terminal Output</span>
            <button
              onClick={() => setOutput(null)}
              className="text-neutral-500 hover:text-neutral-300"
            >
              Clear
            </button>
          </div>
          <pre className="whitespace-pre-wrap overflow-x-auto">{output}</pre>
        </div>
      )}
    </div>
  );
}
