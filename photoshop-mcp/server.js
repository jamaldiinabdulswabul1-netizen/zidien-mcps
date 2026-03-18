import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { exec } from "child_process";

const server = new McpServer({ name: "photoshop", version: "1.0.0" });

server.tool("export_layers", "Export layers from Photoshop", {}, async () => {
  return new Promise((resolve, reject) => {
    exec(`osascript -e 'tell application "Adobe Photoshop 2024" to exportDocument (current document) in "/Users/abdulkarimjamaldiin/Desktop/export.png"'`, (err) => {
      if (err) reject(err);
      else resolve({ content: [{ type: "text", text: "Layers exported." }] });
    });
  });
});

const transport = new StdioServerTransport();
await server.connect(transport);
