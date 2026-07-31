import { fetch } from 'undici';

const API_KEY = "AQ.Ab8RN6JmoErNOtM7Oz9G9y676xszzr1ruZvn76u835KVqBlPrQ";
const model = "gemini-3.5-flash";

async function main() {
  const url = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
  const content = [
    { type: "text", text: `Here is the website URL or description of the service I provide:\nWe provide cheap web design` },
    { type: "text", text: "Based on the provided marketing material or website description, determine what service this business is selling. Output a very short 2-6 word string describing what their ideal client needs to improve their business. For example, if the user sells web design, output 'Needs Web Design'. If they sell SEO, output 'Needs SEO'. If they sell social media management, output 'Needs Social Media Management'. If they sell an AI cold calling bot, output 'Needs AI Cold Calling'. ONLY output the short requirement string, nothing else." }
  ];
  
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 100,
      messages: [{ role: "user", content }]
    })
  });
  console.log(res.status, await res.text());
}
main();
