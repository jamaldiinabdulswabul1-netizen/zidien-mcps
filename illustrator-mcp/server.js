import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { exec } from "child_process";

const server = new McpServer({ name: "illustrator", version: "1.0.0" });

server.tool("export_svg", "Export current Illustrator doc as SVG", {}, async () => {
  return new Promise((resolve, reject) => {
    const script = `
      tell application "Adobe Illustrator"
        set exportOptions to {class:SVG export options}
        export current document to file POSIX file "/Users/abdulkarimjamaldiin/Desktop/export.svg" as SVG with options exportOptions
      end tell
    `;
    exec(`osascript -e '${script}'`, (err) => {
      if (err) reject(err);
      else resolve({ content: [{ type: "text", text: "SVG exported to Desktop." }] });
    });
  });
});

const transport = new StdioServerTransport();
await server.connect(transport);
