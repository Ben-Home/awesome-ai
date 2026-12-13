// Posts one text to X as the account whose tokens are in the environment.
// usage: node scripts/post-to-x.mjs "text"      (X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET)
//        node scripts/post-to-x.mjs --test      (checks the OAuth 1.0a signature against X's documented example)
import { createHmac, randomBytes } from "node:crypto";

const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());

export function signature(method, url, params, consumerSecret, tokenSecret) {
  const base = Object.keys(params).sort().map((k) => `${enc(k)}=${enc(params[k])}`).join("&");
  const text = [method, enc(url), enc(base)].join("&");
  return createHmac("sha1", `${enc(consumerSecret)}&${enc(tokenSecret)}`).update(text).digest("base64");
}

if (process.argv[2] === "--test") {
  // https://developer.x.com/en/docs/authentication/oauth-1-0a/creating-a-signature
  const sig = signature("POST", "https://api.twitter.com/1.1/statuses/update.json", {
    status: "Hello Ladies + Gentlemen, a signed OAuth request!",
    include_entities: "true",
    oauth_consumer_key: "xvz1evFS4wEEPTGEFPHBog",
    oauth_nonce: "kYjzVBB8Y0ZFabxSWbWovY3uYSQ2pTgmZeNu2VS4cg",
    oauth_signature_method: "HMAC-SHA1",
    oauth_timestamp: "1318622958",
    oauth_token: "370773112-GmHxMAgYyLbNEtIKZeRNFsMKPR9EyMZeS9weJAEb",
    oauth_version: "1.0",
  }, "kAcSOqF21Fu85e7zjz7ZN2U4ZRhfV3WpwPAoE3Z7kBw", "LswwdoUaIvS8ltyTt5jkRh4J50vUPVVHtR2YPi5kE");
  if (sig !== "hCtSmYh+iHYCEqBWrE7C7hYmtUk=") throw new Error(`signature mismatch: ${sig}`);
  console.log("ok");
  process.exit(0);
}

const text = process.argv[2];
const { X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET } = process.env;
if (!text) throw new Error("no text");
if (!X_API_KEY || !X_API_SECRET || !X_ACCESS_TOKEN || !X_ACCESS_SECRET) {
  console.log("X secrets are not set; nothing posted.");
  process.exit(0);
}

const url = "https://api.x.com/2/tweets";
const oauth = {
  oauth_consumer_key: X_API_KEY,
  oauth_nonce: randomBytes(16).toString("hex"),
  oauth_signature_method: "HMAC-SHA1",
  oauth_timestamp: String(Math.floor(Date.now() / 1000)),
  oauth_token: X_ACCESS_TOKEN,
  oauth_version: "1.0",
};
oauth.oauth_signature = signature("POST", url, oauth, X_API_SECRET, X_ACCESS_SECRET); // JSON bodies are not signed
const auth = "OAuth " + Object.entries(oauth).map(([k, v]) => `${enc(k)}="${enc(v)}"`).join(", ");

const res = await fetch(url, {
  method: "POST",
  headers: { Authorization: auth, "Content-Type": "application/json" },
  body: JSON.stringify({ text }),
});
const body = await res.text();
if (!res.ok) throw new Error(`X answered ${res.status}: ${body}`);
console.log("posted:", JSON.parse(body).data?.id);
