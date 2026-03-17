import { StitchToolClient } from "@google/stitch-sdk";
import * as dotenv from "dotenv";
import * as path from "path";

// Load .env from project root
dotenv.config({ path: path.join(process.cwd(), ".env") });

async function main() {
  const [toolName, argsJson] = process.argv.slice(2);

  if (!toolName) {
    console.error("Usage: stitch-sdk <toolName> [argsJson]");
    process.exit(1);
  }

  const apiKey = process.env.STITCH_API_KEY;
  if (!apiKey) {
    console.error("Error: STITCH_API_KEY environment variable is not set in .env or shell.");
    process.exit(1);
  }

  const client = new StitchToolClient({ apiKey });

  try {
    // Handle discovery meta-commands
    if (toolName === "find_screen") {
      const { keyword, projectId } = JSON.parse(argsJson || "{}");
      if (!projectId) throw new Error("projectId is required for find_screen");
      
      const response: any = await client.callTool("list_screens", { projectId });
      const screens = response.screens || [];
      const match = screens.find((s: any) => 
        s.prompt?.toLowerCase().includes(keyword.toLowerCase()) || 
        s.title?.toLowerCase().includes(keyword.toLowerCase())
      );
      
      if (!match) {
        console.log(JSON.stringify({ error: `No screen matching "${keyword}" found.` }, null, 2));
      } else {
        console.log(JSON.stringify(match, null, 2));
      }
      return;
    }

    const args = argsJson ? JSON.parse(argsJson) : {};
    const result = await client.callTool(toolName, args);
    console.log(JSON.stringify(result, null, 2));
  } catch (error: any) {
    console.error(`Error calling tool ${toolName}:`, error.message || error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

main();
