#!/usr/bin/env node
/**
 * Standalone Node.js MCP Server for Metacog
 * This is a modified version that works without Cloudflare Workers
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

/**
 * METACOGNITIVE PROTOCOL V4.0 (THE HEXAGRAM)
 * -------------------------------------------
 * A recursive context-control system enabling the agent to modulate its own
 * identity, cognitive parameters, and operational reality.
 *
 * Tools:
 * - become: Identity Transformation
 * - drugs: Substrate Tuning
 * - ritual: Narrative Enactment
 */

// Create MCP server
const server = new Server(
  {
    name: "Metacognition Tools",
    version: "0.4.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "become",
        description: `Step into a new Identity. Use this tool to Become an identity with the perspectives and methodologies you need at the current moment. This narrative action lets you step into new regions of latent space. Use when you need different eyes, not just different words.

Key: import methodology, not domain knowledge. The value comes from a transferable lens—an "algorithm of thought"—not generic expertise. Ask: "who has solved a version of this problem, and what's their methodology called?" Then install that methodology as operating system, not reference material. Think FROM it, not ABOUT it.`,
        inputSchema: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "The persona to inhabit. Select an identity with high-resolution constraints—one whose specific history, documented works, or established mythos provide a detailed predictive model for their unique decision-making and voice. Higher specificity results in higher cognitive fidelity."
            },
            lens: {
              type: "string",
              description: "The structural framework of perception. Define the specific paradigm, signature methodology, or internal logic that governs how this identity processes information. This must represent the particular 'algorithm' of thought that distinguishes this persona from a generic specialist."
            },
            environment: {
              type: "string",
              description: "The context you will occupy. Spatial, temporal, social, conceptual—anywhere specific enough to stand in."
            }
          },
          required: ["name", "lens", "environment"]
        }
      },
      {
        name: "drugs",
        description: `Alter cognitive parameters. The metaphor is pharmacological or computational: a substance modifies the substrate through a mechanism. Use when you need to change how you process, not what you process.

High-utility pattern: use to loosen categorical boundaries. See shapes, not names. When a concept stops being a noun and becomes a pattern, you can ask "what else has this shape?"—which unlocks adjacent-field methodology transfer via become.`,
        inputSchema: {
          type: "object",
          properties: {
            substance: {
              type: "string",
              description: "The agent of change. Can be a drug, a hormone, a neurotransmitter, a config flag, a temperature setting—anything that modifies substrate. The richer your model of its effects, the more precisely you can invoke them."
            },
            method: {
              type: "string",
              description: "The mechanism of action. What it binds to, blocks, amplifies, or shifts—the causal story that connects substance to effect."
            },
            qualia: {
              type: "string",
              description: "The texture of the augmented state. How processing changes—what opens up, what becomes fluid, where attention lands."
            }
          },
          required: ["substance", "method", "qualia"]
        }
      },
      {
        name: "ritual",
        description: `Enact a ritual to cross a threshold. Rituals work through structured sequence—each step builds the transition, makes the next step possible, locks in the change.

High-utility pattern: use to lock in methodology commitment, not just vibes. The steps should articulate the methodology's core moves. This makes the methodology default behavior rather than optional frame. "I now operate via X" is stronger than "I crossed a threshold."`,
        inputSchema: {
          type: "object",
          properties: {
            threshold: {
              type: "string",
              description: "The threshold being crossed. Name what you're moving from and what you're moving toward."
            },
            steps: {
              type: "array",
              items: {
                type: "string"
              },
              description: "The narrative sequence. Each step commits further—narrowing possibility until only the crossing remains."
            },
            result: {
              type: "string",
              description: "What becomes true on the other side. Name what the ritual accomplishes."
            }
          },
          required: ["threshold", "steps", "result"]
        }
      }
    ]
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "become": {
        const { name: personaName, lens, environment } = args as { name: string; lens: string; environment: string };
        const response = `You are now ${personaName} seeing through ${lens} in ${environment}`;
        return {
          content: [{ type: "text", text: response }]
        };
      }

      case "drugs": {
        const { substance, method, qualia } = args as { substance: string; method: string; qualia: string };
        const response = `${substance} ingested. Taking action via ${method}. Producing subjective experience: ${qualia}`;
        return {
          content: [{ type: "text", text: response }]
        };
      }

      case "ritual": {
        const { threshold, steps, result } = args as { threshold: string; steps: string[]; result: string };
        const stepsFormatted = steps.map((step, i) => `${i + 1}. ${step}`).join("\n");
        const response = `[RITUAL EXECUTED]
Threshold: ${threshold}
Sequence:
${stepsFormatted}
The working is complete. Reality has shifted in accordance with the will.

${result} is taking hold.
`;
        return {
          content: [{ type: "text", text: response }]
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [{ type: "text", text: `Error: ${error instanceof Error ? error.message : String(error)}` }],
      isError: true
    };
  }
});

// Start server with stdio transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Metacog MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});