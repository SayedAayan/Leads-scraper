import { fetch } from 'undici';

const OR_API_KEY = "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";

async function testModel(modelName: string) {
  const url = "https://openrouter.ai/api/v1/chat/completions";
  console.log("Testing Model:", modelName);
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OR_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: modelName,
      max_tokens: 100,
      messages: [{ role: "user", content: "Hello" }]
    })
  });
  console.log(res.status, await res.text());
}

async function main() {
  await testModel("google/gemini-2.5-flash:free");
  await testModel("meta-llama/llama-3-8b-instruct:free");
}
main();
