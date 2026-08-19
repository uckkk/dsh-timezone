import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "时区查询";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "timezone_offset",
    description: "返回常见城市/时区的 UTC 偏移。",
    parameters: {"city":{"type":"string","required":true,"description":"如 Beijing / Shanghai / UTC / America/New_York"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const Z = { utc: 0, london: 0, beijing: 8, shanghai: 8, hongkong: 8, singapore: 8, tokyo: 9, seoul: 9, sydney: 10, newyork: -5, chicago: -6, denver: -7, losangeles: -8, paris: 1, berlin: 1, moscow: 3, dubai: 4, mumbai: 5.5, "america/new_york": -5, "asia/shanghai": 8, "europe/london": 0, "europe/paris": 1 }; const key = String(a.city).toLowerCase().replace(/[\s-]/g, ""); if (!(key in Z)) return { output: null }; return { output: { city: String(a.city), utc_offset_hours: Z[key] } }; })(args),
  }));
  ctx.tools.register(defineTool({
    name: "timezone_list",
    description: "列出常见时区偏移表。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => (() => ({ output: [{ "utc": 0 }, { "beijing": 8 }, { "tokyo": 9 }, { "new_york": -5 }, { "paris": 1 }, { "moscow": 3 }, { "sydney": 10 }] }))(args),
  }));
}

export { apply, inject, name };
