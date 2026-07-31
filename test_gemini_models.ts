import { fetch } from 'undici';

const API_KEY = "AQ.Ab8RN6JmoErNOtM7Oz9G9y676xszzr1ruZvn76u835KVqBlPrQ";

async function testModel(modelName: string) {
  const url = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
  console.log("Testing Model:", modelName);
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: modelName,
      messages: [{ role: "user", content: "Hello" }]
    })
  });
  console.log(res.status, await res.text());
}

async function main() {
  await testModel("gemini-1.5-flash");
  await testModel("gemini-1.5-flash-latest");
  await testModel("gemini-1.5-flash-8b");
  await testModel("gemini-1.5-pro");
  await testModel("gemini-2.0-flash-exp");
  
  // also let's just list the models using the official endpoint
  const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
  const listRes = await fetch(listUrl);
  const listJson = await listRes.json();
  console.log("Available Models:", (listJson as any).models?.map((m: any) => m.name));
}
main();
