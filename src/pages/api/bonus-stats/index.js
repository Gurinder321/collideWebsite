import fs from "fs";
import path from "path";
import { createClient } from "redis";
import { bonuses } from "@/json/bonuses";

// Views and hearts are saved in Redis (added through Vercel's Storage tab).
// Both kinds work: "Redis" (gives REDIS_URL) and "Upstash" (gives a REST URL and token).
// On your own computer, without those settings, they go to .data/bonus-stats.json.
// Vercel may add a prefix to these names (such as STORAGE_), so match on how they end.
const setting = (...endings) => {
  const name = Object.keys(process.env).find((key) => endings.some((ending) => key.endsWith(ending)));
  return name && process.env[name];
};
const url = setting("KV_REST_API_URL", "UPSTASH_REDIS_REST_URL");
const token = setting("KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN");
const redisUrl = setting("REDIS_URL");
const useRedis = Boolean(redisUrl || (url && token));
const useFile = !useRedis && process.env.NODE_ENV !== "production";
const filePath = path.join(process.cwd(), ".data", "bonus-stats.json");

const COMMANDS = { view: ["INCR", "views"], heart: ["INCR", "hearts"], unheart: ["DECR", "hearts"] };

// Reuses one connection between requests.
function connect() {
  if (!globalThis.bonusRedis) {
    const client = createClient({ url: redisUrl, socket: { connectTimeout: 5000, reconnectStrategy: false } });
    client.on("error", (error) => console.error("Redis:", error.message));
    client.on("end", () => { globalThis.bonusRedis = null; });
    globalThis.bonusRedis = client.connect().then(() => client).catch((error) => {
      globalThis.bonusRedis = null;
      throw error;
    });
  }
  return globalThis.bonusRedis;
}

async function redis(commands) {
  if (redisUrl) {
    const client = await connect();
    return Promise.all(commands.map((command) => client.sendCommand(command)));
  }

  const response = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(commands),
  });
  if (!response.ok) throw new Error(`Redis error ${response.status}`);
  return (await response.json()).map((item) => item.result);
}

function readFile() {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return {};
  }
}

async function change(slug, action) {
  const [command, field] = COMMANDS[action];
  if (useRedis) return redis([[command, `bonus:${slug}:${field}`]]);

  const data = readFile();
  data[slug] = { views: 0, hearts: 0, ...data[slug] };
  data[slug][field] = Math.max(0, data[slug][field] + (command === "INCR" ? 1 : -1));
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data));
}

async function readAll() {
  const saved = useFile ? readFile() : null;
  const values = useRedis
    ? await redis(bonuses.flatMap(({ slug }) => [["GET", `bonus:${slug}:views`], ["GET", `bonus:${slug}:hearts`]]))
    : null;

  return Object.fromEntries(
    bonuses.map(({ slug }, i) => {
      const views = values ? values[i * 2] : saved[slug]?.views;
      const hearts = values ? values[i * 2 + 1] : saved[slug]?.hearts;
      return [slug, { views: Math.max(0, Number(views) || 0), hearts: Math.max(0, Number(hearts) || 0) }];
    })
  );
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!useRedis && !useFile) return res.status(200).json({ enabled: false });

  try {
    if (req.method === "POST") {
      const { slug, action } = req.body || {};
      const known = bonuses.some((bonus) => bonus.slug === slug);
      if (!known || !Object.hasOwn(COMMANDS, action)) return res.status(400).json({ error: "Bad request" });
      await change(slug, action);
    } else if (req.method !== "GET") {
      return res.status(405).json({ error: "Method not allowed" });
    }
    return res.status(200).json({ enabled: true, stats: await readAll() });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ enabled: false });
  }
}
