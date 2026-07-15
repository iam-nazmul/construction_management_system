export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div>
        <h1>Hello world!</h1>
        <h2>Advantages of Claude Code</h2>
        <ul>
          <li>Works directly in your terminal — no context switching</li>
          <li>Understands your entire codebase, not just single files</li>
          <li>Edits files, runs commands, and fixes bugs autonomously</li>
          <li>Creates commits and pull requests for you</li>
          <li>Explains unfamiliar code and answers questions about your project</li>
          <li>Extensible with hooks, slash commands, and MCP servers</li>
          <li>Available in the CLI, desktop and web apps, and IDE extensions</li>
        </ul>
      </div>
    </main>
  );
}
