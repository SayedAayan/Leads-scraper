import { fetch } from 'undici';

const API_KEY = "AQ.Ab8RN6JmoErNOtM7Oz9G9y676xszzr1ruZvn76u835KVqBlPrQ";
const model = "gemini-3.5-flash";

async function main() {
  const url = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: model,
      messages: [{ role: "user", content: "Hello" }]
    })
  });
  console.log(res.status, res.headers.get("retry-after"));
  const text = await res.text();
  console.log(text.substring(0, 500));
}
main();
