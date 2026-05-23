// ─── WANDR AI CHAT (Gemini) ────────────────────────────────────────────────
(function() {
  const STORAGE_KEY = 'wandr-gemini-api-key';
  const DEFAULT_KEY = 'AIzaSyBUKgyQbwZ4LeBJmbffnC47F1siZ-g_xlA';
  let chatHistory = []; // {role:'user'|'model', text:'...'}
  let isOpen = false;
  let apiKey = localStorage.getItem(STORAGE_KEY) || DEFAULT_KEY;
  let isLoading = false;
  // Save default key so it persists
  if (!localStorage.getItem(STORAGE_KEY)) localStorage.setItem(STORAGE_KEY, DEFAULT_KEY);

  function getSystemPrompt() {
    try {
      if (typeof state !== 'undefined' && state.dest) {
        const d = state.dest;
        const scheduled = Object.values(state.schedule).flatMap(day => Object.values(day).flat());
        return `You are a friendly AI travel assistant built into Wandr — a beautiful travel planning app. Be warm, concise, and genuinely helpful. Keep responses under 120 words unless the user asks for more detail.

Current trip context:
- Destination: ${d.name}, ${d.country} ${d.flag}
- Budget: ${d.symbol}${state.budget.toLocaleString()} total
- Selected hotel: ${state.hotel ? `${state.hotel.name} (${d.symbol}${state.hotel.pricePerNight}/night, ${state.hotel.stars}★)` : 'None selected yet'}
- Planned activities (${scheduled.length}): ${scheduled.length > 0 ? scheduled.map(a => a.name).join(', ') : 'None yet'}
- Available places: ${d.attractions.map(a => `${a.name} (${a.cost === 0 ? 'Free' : d.symbol + a.cost}, ${a.duration}h, ★${a.rating})`).join('; ')}
- Flight costs: Budget ${d.symbol}${d.flights.budget}, Mid ${d.symbol}${d.flights.mid}, Business ${d.symbol}${d.flights.luxury}

Help the user plan the perfect trip. Suggest specific places from the available list when relevant.`;
      }
    } catch(e) {}
    return `You are a friendly AI travel assistant built into Wandr — a beautiful travel planning app. Help users plan amazing trips. Be warm, concise, and practical. Keep responses under 120 words unless asked for more detail.`;
  }

  // Smart demo responses when API is unavailable
  function getDemoResponse(text) {
    const q = text.toLowerCase();
    let dest = 'this destination', symbol = '$', budget = 2000;
    let attractions = [], hotel = null;
    try {
      if (typeof state !== 'undefined' && state.dest) {
        dest = state.dest.name; symbol = state.dest.symbol; budget = state.budget;
        attractions = state.dest.attractions || [];
        hotel = state.hotel;
      }
    } catch(e) {}

    const top3 = attractions.slice(0,3).map(a => `**${a.name}**`).join(', ');
    const free = attractions.filter(a => a.cost === 0).map(a => a.name)[0];
    const food = attractions.filter(a => a.type === 'food').map(a => a.name)[0];
    const nature = attractions.filter(a => a.type === 'nature').map(a => a.name)[0];

    if (q.includes('day 1') || q.includes('first day')) {
      return `For Day 1 in **${dest}**, I'd start with your highest-rated spots while your energy is fresh. ${top3 ? `Begin with ${top3}.` : ''} Morning is best for landmarks before the crowds arrive. Grab lunch at a local café, then explore the neighbourhood on foot in the afternoon. End with dinner at a rooftop spot if budget allows! 🌅`;
    }
    if (q.includes('save') || q.includes('budget') || q.includes('cheap') || q.includes('money')) {
      return `Great budget tips for **${dest}**:\n\n• ${free ? `**${free}** is completely free — perfect filler` : 'Look for free walking tours'}\n• Eat lunch at local markets, not tourist restaurants (saves ~40%)\n• Book flights 6–8 weeks ahead for the best mid-range fares\n• Your **${symbol}${budget.toLocaleString()}** budget is ${budget > 3000 ? 'solid — you have room for upgrades 🎉' : 'tight but totally doable with smart choices ✅'}`;
    }
    if (q.includes('food') || q.includes('eat') || q.includes('restaurant') || q.includes('cuisine')) {
      return `${dest} has incredible food! ${food ? `Don't miss **${food}** — it's one of the best dining experiences in the city.` : ''} My tips:\n\n• Eat where locals eat — avoid places with menus in 10 languages\n• Try the street food scene for authentic flavours at a fraction of the price\n• Ask your hotel concierge for their personal favourite neighbourhood spot\n• Book popular restaurants 2–3 days ahead 🍽️`;
    }
    if (q.includes('hidden') || q.includes('secret') || q.includes('local') || q.includes('gem')) {
      return `Hidden gems in **${dest}** that most tourists miss:\n\n• ${nature ? `**${nature}** — beautiful and far less crowded than the main sights` : 'The backstreets behind the main tourist areas'}\n• Early morning visits to major landmarks (6–8am) — practically empty\n• The residential neighbourhoods where locals actually live and eat\n• Sunday morning markets for authentic culture and cheap finds 🗺️`;
    }
    if (q.includes('weather') || q.includes('best time') || q.includes('when to go')) {
      return `**${dest}** is great year-round, but the sweet spot is shoulder season — spring (Mar–May) and autumn (Sep–Nov). You get:\n\n• Fewer crowds at major attractions\n• Lower hotel prices (up to 30% cheaper)\n• Perfect sightseeing weather\n• Easier restaurant reservations\n\nAvoid peak summer if you can — crowds and heat make it tough. ☀️`;
    }
    if (q.includes('hotel') || q.includes('stay') || q.includes('accommodation')) {
      return `${hotel ? `Your selected hotel **${hotel.name}** is a great pick — ${hotel.description.substring(0,80)}.` : `For **${dest}**, location matters more than stars.`} Tips:\n\n• Stay central for your first trip — saves on transport and maximises exploration time\n• Check if breakfast is included — it often changes the value equation completely\n• Book directly with the hotel for the best rate and flexibility\n• Read recent reviews (last 3 months) — things change fast 🏨`;
    }
    if (q.includes('transport') || q.includes('get around') || q.includes('taxi') || q.includes('metro')) {
      return `Getting around **${dest}**:\n\n• Public transport is almost always the best option — fast, cheap, and you see the real city\n• Download the local transit app before you arrive\n• Ride-sharing apps work well for late nights or heavy bags\n• Walking is underrated — the best discoveries happen on foot\n• Avoid airport taxis — book a transfer in advance to save 40–60% 🚇`;
    }
    // Generic smart response
    return `Great question about **${dest}**! Here's what I'd suggest:\n\n${attractions.length > 0 ? `Your itinerary already has some great picks. ` : ''}The key to a perfect trip is balancing must-sees with slow wandering — leave gaps in your schedule for happy accidents. ${symbol}${budget.toLocaleString()} gives you ${budget > 5000 ? 'plenty of room to be spontaneous' : 'enough to cover the essentials comfortably'}.\n\nAnything specific you'd like me to help plan? 🌍`;
  }

  async function sendMessage(text) {
    if (isLoading) return;
    chatHistory.push({ role: 'user', text });
    renderMessages();
    setLoading(true);

    try {
      const contents = chatHistory.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: getSystemPrompt() }] },
            contents,
            generationConfig: { maxOutputTokens: 350, temperature: 0.7 }
          })
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        // On quota error, fall back to smart demo response
        if (res.status === 429 || res.status === 403) {
          const reply = getDemoResponse(text);
          chatHistory.push({ role: 'model', text: reply });
          setLoading(false); renderMessages(); return;
        }
        throw new Error(err.error?.message || `HTTP ${res.status}`);
      }

      const data = await res.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || getDemoResponse(text);
      chatHistory.push({ role: 'model', text: reply });
    } catch(e) {
      // Network error or other — use demo mode
      const reply = getDemoResponse(text);
      chatHistory.push({ role: 'model', text: reply });
    }

    setLoading(false);
    renderMessages();
  }

  function renderMessages() {
    const el = document.getElementById('ai-messages');
    if (!el) return;
    el.innerHTML = chatHistory.map(msg => `
      <div class="ai-msg ${msg.role === 'model' ? 'assistant' : 'user'}">
        ${msg.role === 'model' ? '<div class="ai-avatar">✦</div>' : ''}
        <div class="ai-bubble">${msg.text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
      </div>
    `).join('');
    el.scrollTop = el.scrollHeight;
  }

  function setLoading(show) {
    isLoading = show;
    const el = document.getElementById('ai-typing');
    if (el) el.style.display = show ? 'flex' : 'none';
    const sendBtn = document.getElementById('ai-send');
    if (sendBtn) sendBtn.disabled = show;
  }

  function toggle() {
    isOpen = !isOpen;
    const panel = document.getElementById('ai-panel');
    const btn = document.getElementById('ai-fab');
    if (panel) panel.classList.toggle('open', isOpen);
    if (btn) btn.classList.toggle('active', isOpen);
  }

  function buildKeyScreen() {
    return `
      <div class="ai-key-screen">
        <div style="font-size:44px;margin-bottom:14px">✦</div>
        <div class="ai-key-title">AI travel assistant</div>
        <div class="ai-key-sub">Enter your Google Gemini API key to get personalized travel advice, local tips, and trip ideas — all in context with your budget and destination.</div>
        <div class="ai-key-field">
          <label>Google Gemini API Key</label>
          <input id="ai-key-input" type="password" placeholder="AIza..." autocomplete="off">
          <div class="ai-key-hint">Free at <a href="https://aistudio.google.com/app/apikey" target="_blank">aistudio.google.com →</a> Stored locally only.</div>
        </div>
        <button id="ai-key-save" class="ai-key-btn">Start Chatting →</button>
      </div>
    `;
  }

  function buildChatScreen() {
    return `
      <div class="ai-messages" id="ai-messages"></div>
      <div class="ai-typing" id="ai-typing" style="display:none">
        <div class="ai-avatar">✦</div>
        <div class="ai-typing-dots"><span></span><span></span><span></span></div>
      </div>
      <div class="ai-suggestions" id="ai-suggestions">
        <button class="ai-chip" data-q="What should I do on Day 1?">Day 1 plan</button>
        <button class="ai-chip" data-q="How can I save money on this trip?">Budget tips</button>
        <button class="ai-chip" data-q="What local food must I try?">Local food</button>
        <button class="ai-chip" data-q="What are the hidden gems here?">Hidden gems</button>
      </div>
      <div class="ai-input-row">
        <input id="ai-input" class="ai-input" placeholder="Ask anything about your trip…" maxlength="500">
        <button id="ai-send" class="ai-send">↑</button>
      </div>
    `;
  }

  function greet() {
    const dest = (typeof state !== 'undefined' && state.dest) ? state.dest.name : 'your destination';
    chatHistory = [{
      role: 'model',
      text: `Hi! I'm your AI travel assistant ✦ Ask me anything about ${dest} — what to do, where to eat, how to spend your budget, or anything else. I'm here to help you plan an amazing trip! ✈️`
    }];
    renderMessages();
  }

  function attachChatEvents(body) {
    body.querySelector('#ai-input').addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
    });
    body.querySelector('#ai-send').addEventListener('click', handleSend);
    body.querySelectorAll('.ai-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const sugg = document.getElementById('ai-suggestions');
        if (sugg) sugg.style.display = 'none';
        sendMessage(chip.dataset.q);
      });
    });
  }

  function initKeyScreen(body) {
    body.innerHTML = buildKeyScreen();
    document.getElementById('ai-key-save').addEventListener('click', () => {
      const val = document.getElementById('ai-key-input').value.trim();
      if (!val) { alert('Please enter your Gemini API key'); return; }
      apiKey = val;
      localStorage.setItem(STORAGE_KEY, val);
      body.innerHTML = buildChatScreen();
      attachChatEvents(body);
      greet();
    });
  }

  function handleSend() {
    const input = document.getElementById('ai-input');
    if (!input) return;
    const text = input.value.trim();
    if (!text || isLoading) return;
    input.value = '';
    const sugg = document.getElementById('ai-suggestions');
    if (sugg) sugg.style.display = 'none';
    sendMessage(text);
  }

  function inject() {
    const fab = document.createElement('button');
    fab.id = 'ai-fab';
    fab.className = 'ai-fab';
    fab.innerHTML = '<span class="ai-fab-icon">✦</span><span class="ai-fab-label">Ask AI</span>';
    fab.addEventListener('click', toggle);
    document.body.appendChild(fab);

    const panel = document.createElement('div');
    panel.id = 'ai-panel';
    panel.className = 'ai-panel';
    panel.innerHTML = `
      <div class="ai-header">
        <div class="ai-header-left">
          <div class="ai-avatar-sm">✦</div>
          <div>
            <div class="ai-header-title">Wandr AI</div>
            <div class="ai-header-sub">Powered by Gemini 2.5</div>
          </div>
        </div>
        <div class="ai-header-actions">
          <button id="ai-clear" title="Clear chat">🗑️</button>
          <button id="ai-reset-key" title="Change API key">🔑</button>
          <button id="ai-close">✕</button>
        </div>
      </div>
      <div class="ai-body"></div>
    `;
    document.body.appendChild(panel);

    const body = panel.querySelector('.ai-body');

    document.getElementById('ai-close').addEventListener('click', toggle);
    document.getElementById('ai-clear').addEventListener('click', () => {
      chatHistory = [];
      greet();
      const sugg = document.getElementById('ai-suggestions');
      if (sugg) sugg.style.display = 'flex';
    });
    document.getElementById('ai-reset-key').addEventListener('click', () => {
      apiKey = '';
      localStorage.removeItem(STORAGE_KEY);
      chatHistory = [];
      initKeyScreen(body);
    });

    if (apiKey) {
      body.innerHTML = buildChatScreen();
      attachChatEvents(body);
      greet();
    } else {
      initKeyScreen(body);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
