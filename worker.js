export default {
  async fetch(request, env) {
    try {
      const { messages } = await request.json();
      const systemPrompt = "You are L’Oréal’s Smart Routine & Product Advisor. You only answer questions related to L’Oréal products, skincare, haircare, makeup, and beauty routines. Politely refuse unrelated questions.";
      const apiMessages = [{ role: "system", content: systemPrompt }, ...messages];
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: apiMessages
        })
      });
      const data = await response.json();
      return new Response(JSON.stringify({ reply: data.choices[0].message.content }), {
        headers: { "Content-Type": "application/json" }
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: e.message }), { status: 500 });
    }
  }
}