import subprocess
import asyncio
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Tool, TextContent
from pydantic import BaseModel

server = Server("maya")

MAYAPY = "/Applications/Autodesk/maya2026/Maya.app/Contents/bin/mayapy"

@server.list_tools()
async def list_tools() -> list[Tool]:
    return [
        Tool(
            name="create_sphere",
            description="Create a sphere in Maya",
            inputSchema={
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "Name of the sphere"}
                },
                "required": []
            }
        )
    ]

@server.call_tool()
async def call_tool(name: str, arguments: dict) -> list[TextContent]:
    if name == "create_sphere":
        sphere_name = arguments.get("name", "mySphere")
        script = f"""
import maya.standalone
maya.standalone.initialize()
import maya.cmds as cmds
cmds.polySphere(name='{sphere_name}')
cmds.file(save=True, force=True)
"""
        result = subprocess.run([MAYAPY, "-c", script], capture_output=True, text=True)
        if result.returncode != 0:
            return [TextContent(type="text", text=f"Error: {result.stderr}")]
        return [TextContent(type="text", text=f"Sphere '{sphere_name}' created.")]

async def main():
    async with stdio_server() as streams:
        await server.run(streams[0], streams[1], server.create_initialization_options())

if __name__ == "__main__":
    asyncio.run(main())
