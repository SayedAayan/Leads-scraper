import { fetch } from 'undici';

const API_KEY = "AQ.Ab8RN6JmoErNOtM7Oz9G9y676xszzr1ruZvn76u835KVqBlPrQ";
const model = "gemini-1.5-flash";

async function testUrl(url: string) {
  console.log("Testing:", url);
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
  console.log(res.status, await res.text());
}

async function main() {
  await testUrl("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions");
  await testUrl("https://generativelanguage.googleapis.com/v1beta/openai/v1/chat/completions");
}
main();
