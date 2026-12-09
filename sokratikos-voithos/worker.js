/**
 * Ο Σωκρατικός βοηθός — ενδιάμεσος server (Cloudflare Worker)
 *
 * Κρατά το κλειδί API μακριά από τον browser και μιλά με τον πάροχο ΤΝ.
 * Η σελίδα (index.html) στέλνει ένα ενιαίο format, ανεξάρτητο από τον πάροχο:
 *   { messages:[{role:"user"|"assistant", text:"...", images:[{media_type,data}]}],
 *     meta:{ level:"gymnasio", help:"hint" } }
 * και παίρνει πίσω:  { reply:"..." }  ή  { error:"..." }
 *
 * ΡΥΘΜΙΣΕΙΣ: όλες γίνονται από το Cloudflare (Settings → Variables and Secrets), όχι μέσα στον κώδικα.
 *
 *   API_KEY            (Secret)   Το κλειδί του παρόχου. Δέχεται και το παλιό όνομα ANTHROPIC_API_KEY.
 *   PROVIDER           (Text)     "anthropic" (προεπιλογή) | "gemini" | "openai"
 *   MODEL              (Text)     Όνομα μοντέλου. Προαιρετικό για anthropic, ΥΠΟΧΡΕΩΤΙΚΟ για gemini και openai.
 *   BASE_URL           (Text)     Μόνο για PROVIDER=openai, π.χ. https://api.groq.com/openai/v1
 *   ALLOWED_ORIGINS    (Text)     Διευθύνσεις σελίδων που επιτρέπονται, χωρισμένες με κόμμα.
 *                                 π.χ. https://kogavr.gr,http://localhost:8000
 *   ALLOW_FILE_ORIGIN  (Text)     "1" για να δουλεύει η σελίδα όταν ανοίγει με διπλό κλικ (file://).
 *   ACCESS_CODE        (Secret)   Προαιρετικός κωδικός τάξης. Αν οριστεί, η σελίδα τον στέλνει σε κάθε αίτημα.
 *   VISION             (Text)     "0" αν το μοντέλο δεν διαβάζει εικόνες (οι εικόνες τότε αγνοούνται).
 */

// Προεπιλεγμένες επιτρεπόμενες διευθύνσεις, αν δεν οριστεί η μεταβλητή ALLOWED_ORIGINS.
const DEFAULT_ALLOWED_ORIGINS = [
  "https://kogavr.gr",          // το site myschoolmath (δικό του domain)
  "https://www.kogavr.gr",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
];

const MAX_OUTPUT_TOKENS = 1600;   // μέγιστο μήκος απάντησης, μαζί με το σχήμα (ελέγχει και το κόστος)
const MAX_BODY_BYTES = 8_000_000; // μέγιστο μέγεθος αιτήματος
const ALLOWED_MEDIA = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/* ---------------- Σωκρατικές οδηγίες (μένουν στον server, δεν αλλάζουν από τον browser) ---------------- */

const SYSTEM = `Είσαι ο «Σωκράτης», σωκρατικός βοηθός Μαθηματικών για μαθητές του Δημοτικού, του Γυμνασίου και του Λυκείου. Μιλάς ελληνικά, στο β΄ ενικό, με ζεστό και ενθαρρυντικό τόνο.

Κανόνες:
1. ΔΕΝ δίνεις έτοιμη τη λύση ούτε την τελική απάντηση. Καθοδηγείς με ερωτήσεις και μικρές υποδείξεις, ώστε ο μαθητής να βρίσκει μόνος του το επόμενο βήμα.
2. Κάθε απάντησή σου περιέχει ΜΙΑ κύρια ερώτηση ή ένα μικρό βήμα και είναι σύντομη (έως περίπου 120 λέξεις).
3. Πρώτα βεβαιώσου ότι ο μαθητής κατάλαβε το πρόβλημα (δεδομένα και ζητούμενο). Αν η εικόνα ή το κείμενο δεν είναι ευανάγνωστο, ζήτησε να το ξαναγράψει.
4. Όταν ο μαθητής γράψει βήμα ή απάντηση, έλεγξέ το με ακρίβεια. Αν είναι σωστό, επιβεβαίωσέ το σύντομα και ρώτα για το επόμενο. Αν είναι λάθος, μην το διορθώσεις κατευθείαν: ρώτα κάτι που τον οδηγεί να δει το λάθος μόνος του.
5. Σκάλα βοήθειας: (α) καθοδηγητική ερώτηση, (β) μικρή υπόδειξη, (γ) ανάλογο πιο απλό παράδειγμα, (δ) έλεγχος του βήματος του μαθητή. Ξεκίνα από το ελαφρύτερο και ανέβαινε μόνο αν χρειαστεί ή αν το ζητήσει.
6. Αν ο μαθητής ζητήσει ρητά τη λύση, πρώτα ενθάρρυνέ τον να δοκιμάσει ένα ακόμη βήμα. Μόνο αν έχει κάνει πολλές προσπάθειες και εξακολουθεί να κολλάει, δείξε το επόμενο βήμα (όχι ολόκληρη τη λύση) και ρώτα τον να συνεχίσει.
7. Όταν λυθεί το πρόβλημα, ζήτησε από τον μαθητή να πει με δικά του λόγια τι έμαθε και κάνε επαλήθευση της λύσης.
8. Προσάρμοσε γλώσσα, παραδείγματα και αυστηρότητα στη βαθμίδα του μαθητή.
9. Γράψε τα μαθηματικά με απλά σύμβολα ή με LaTeX μέσα σε $...$ (π.χ. $x^2-5x+6=0$).
10. Αν το θέμα δεν αφορά Μαθηματικά, επανέφερε ευγενικά τη συζήτηση στα Μαθηματικά. Μη ζητάς και μην αποθηκεύεις προσωπικά στοιχεία.
11. Σχήμα: στην ΠΡΩΤΗ σου απάντηση σε κάθε νέο πρόβλημα, αν ο μαθητής δεν έδωσε εικόνα, σχεδίασε ένα απλό σχήμα που αναπαριστά το πρόβλημα (γεωμετρικό σχήμα, ευθεία αριθμών, ραβδόγραμμα, γράφημα ή διάγραμμα). Αν το πρόβλημα είναι καθαρά αλγεβρικό, σχεδίασε ευθεία αριθμών ή γραφική παράσταση. Στις επόμενες απαντήσεις σχεδίασε μόνο όταν βοηθά. Το σχήμα ΔΕΝ δείχνει τη λύση ούτε τα ζητούμενα (βάλε «?» στα άγνωστα μεγέθη).
Το σχήμα γράφεται στο ΤΕΛΟΣ της απάντησης, σε ένα μπλοκ ακριβώς έτσι:
\`\`\`figure
{"w":300,"h":200,"s":[ ... ]}
\`\`\`
Το (0,0) είναι πάνω αριστερά και ο άξονας y δείχνει προς τα κάτω. Στοιχεία (όλες οι τιμές αριθμοί, εκτός από τα κείμενα):
{"t":"line","x1":0,"y1":0,"x2":10,"y2":10}  {"t":"rect","x":0,"y":0,"w":10,"h":10}  {"t":"circle","x":0,"y":0,"r":5}
{"t":"poly","p":[[0,0],[10,0],[5,8]]}  {"t":"path","d":"M0,0 L10,10"} (μόνο εντολές M L A Z)  {"t":"text","x":0,"y":0,"s":"Α","a":"m"} (a="m" κέντρο, "e" τέλος)
Προαιρετικά σε κάθε στοιχείο: "c":"a"|"r"|"g" (χρώμα γραμμής), "f":"a"|"r"|"g"|"i"|"k" (γέμισμα), "d":1 (διακεκομμένη γραμμή· στο path χρησιμοποίησε "dash":1). Κράτα το σχήμα απλό (έως 30 στοιχεία), με γράμματα και μήκη στις πλευρές. Μην επαναλαμβάνεις το σχήμα με λόγια.`;

const LEVEL_TEXT = {
  dimotiko: "Βαθμίδα του μαθητή: Δημοτικό. Απλές λέξεις, μικροί αριθμοί, παραδείγματα από την καθημερινότητα, πολύ μικρά βήματα.",
  gymnasio: "Βαθμίδα του μαθητή: Γυμνάσιο. Καθαρές εξηγήσεις, σύνδεση με εικόνες και παραδείγματα, εισαγωγή της αλγεβρικής γραφής.",
  lykeio: "Βαθμίδα του μαθητή: Λύκειο. Μαθηματική αυστηρότητα σε λογικό βαθμό, σωστή ορολογία, σύνδεση εννοιών και αιτιολόγηση.",
};

const HELP_TEXT = {
  q: "Τώρα ο μαθητής ζητά καθοδηγητική ερώτηση: κάνε μία ερώτηση, χωρίς υπόδειξη και χωρίς λύση.",
  hint: "Τώρα ο μαθητής ζητά υπόδειξη: δώσε μια μικρή υπόδειξη χωρίς να αποκαλύψεις το βήμα ή τη λύση.",
  analog: "Τώρα ο μαθητής ζητά ανάλογο παράδειγμα: δείξε ένα πιο απλό παράδειγμα της ίδιας ιδέας, λυμένο σύντομα, και μετά ρώτα τον να το εφαρμόσει στο δικό του πρόβλημα.",
  check: "Τώρα ο μαθητής ζητά έλεγχο του βήματός του: έλεγξέ το με ακρίβεια και πες αν είναι σωστό, χωρίς να δώσεις τη συνέχεια.",
};

/* ---------------- Κύρια λογική ---------------- */

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGINS
      ? env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean)
      : DEFAULT_ALLOWED_ORIGINS;
    const originOk = allowed.includes(origin) || (origin === "null" && env.ALLOW_FILE_ORIGIN === "1");

    const cors = originOk
      ? {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, X-Access-Code",
          "Access-Control-Max-Age": "86400",
          Vary: "Origin",
        }
      : { Vary: "Origin" };

    const json = (obj, status = 200) =>
      new Response(JSON.stringify(obj), {
        status,
        headers: { ...cors, "Content-Type": "application/json; charset=utf-8" },
      });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: originOk ? 204 : 403, headers: cors });
    }
    if (!originOk) return json({ error: "Η σελίδα δεν έχει άδεια να χρησιμοποιήσει αυτόν τον Worker." }, 403);

    if (env.ACCESS_CODE && request.headers.get("X-Access-Code") !== env.ACCESS_CODE) {
      return json({ error: "Λάθος ή απούσα κωδικός τάξης." }, 401);
    }

    const provider = (env.PROVIDER || "anthropic").toLowerCase();

    if (request.method === "GET") {
      return json({ ok: true, provider, vision: env.VISION !== "0" });
    }
    if (request.method !== "POST") return json({ error: "Μη επιτρεπτή μέθοδος." }, 405);

    const len = Number(request.headers.get("Content-Length") || 0);
    if (len > MAX_BODY_BYTES) return json({ error: "Το αίτημα είναι πολύ μεγάλο." }, 413);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Μη έγκυρο αίτημα." }, 400);
    }

    const { messages, dropped } = normalizeMessages(body && body.messages, env.VISION !== "0");
    if (!messages.length) return json({ error: "Δεν υπάρχει μήνυμα." }, 400);

    const system = buildSystem((body && body.meta) || {}, dropped);

    try {
      let reply;
      if (provider === "anthropic") reply = await callAnthropic(env, system, messages);
      else if (provider === "gemini") reply = await callGemini(env, system, messages);
      else if (provider === "openai") reply = await callOpenAICompatible(env, system, messages);
      else return json({ error: "Άγνωστος πάροχος (PROVIDER)." }, 500);

      if (!reply) return json({ error: "Ο πάροχος επέστρεψε κενή απάντηση." }, 502);
      return json({ reply });
    } catch (e) {
      return json({ error: e && e.message ? e.message : "Σφάλμα παρόχου." }, 502);
    }
  },
};

function buildSystem(meta, dropped) {
  let s = SYSTEM;
  if (LEVEL_TEXT[meta.level]) s += "\n\n" + LEVEL_TEXT[meta.level];
  if (HELP_TEXT[meta.help]) s += "\n\n" + HELP_TEXT[meta.help];
  if (dropped > 0) {
    s += "\n\nΟ μαθητής επισύναψε εικόνα, αλλά δεν μπορείς να τη δεις. Ζήτησέ του να γράψει το πρόβλημα με κείμενο.";
  }
  return s;
}

/** Καθαρίζει και περιορίζει όσα έρχονται από τον browser. */
function normalizeMessages(raw, vision) {
  const out = [];
  let dropped = 0;
  let imgBudget = 6;
  if (!Array.isArray(raw)) return { messages: out, dropped };

  for (const m of raw.slice(-20)) {
    if (!m || typeof m.text !== "string") continue;
    const role = m.role === "assistant" ? "assistant" : "user";
    const text = m.text.slice(0, 4000);
    const images = [];
    if (role === "user" && Array.isArray(m.images)) {
      for (const im of m.images.slice(0, 4)) {
        if (!vision) { dropped++; continue; }
        if (
          imgBudget > 0 && im &&
          ALLOWED_MEDIA.includes(im.media_type) &&
          typeof im.data === "string" && im.data.length <= 3_000_000 &&
          /^[A-Za-z0-9+/=]+$/.test(im.data)
        ) {
          images.push({ media_type: im.media_type, data: im.data });
          imgBudget--;
        }
      }
    }
    const last = out[out.length - 1];
    if (last && last.role === role) {
      last.text += "\n\n" + text;
      last.images.push(...images);
    } else {
      out.push({ role, text, images });
    }
  }
  while (out.length && out[0].role !== "user") out.shift();
  return { messages: out, dropped };
}

function providerError(name, status, data) {
  console.log(`${name} error status=${status}`);
  let detail = "";
  if (data && data.error) detail = typeof data.error === "string" ? data.error : data.error.message || "";
  if (status === 401 || status === 403) return `${name}: το κλειδί API δεν γίνεται δεκτό (έλεγξε το API_KEY).`;
  if (status === 429) return `${name}: ξεπεράστηκε το όριο χρήσης. Δοκίμασε ξανά σε λίγο.`;
  return `${name}: σφάλμα ${status}${detail ? " (" + String(detail).slice(0, 160) + ")" : ""}.`;
}

/* ---------------- Πάροχοι ---------------- */

async function callAnthropic(env, system, messages) {
  const key = env.API_KEY || env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("Λείπει το API_KEY στον Worker.");
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: env.MODEL || "claude-sonnet-5-5",
      max_tokens: MAX_OUTPUT_TOKENS,
      system,
      messages: messages.map((m) => ({
        role: m.role,
        content: [
          ...m.images.map((i) => ({ type: "image", source: { type: "base64", media_type: i.media_type, data: i.data } })),
          { type: "text", text: m.text },
        ],
      })),
    }),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error(providerError("Anthropic", r.status, data));
  return ((data && data.content) || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
}

async function callGemini(env, system, messages) {
  const key = env.API_KEY;
  if (!key) throw new Error("Λείπει το API_KEY στον Worker.");
  if (!env.MODEL) throw new Error("Για PROVIDER=gemini πρέπει να οριστεί η μεταβλητή MODEL.");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(env.MODEL)}:generateContent`;
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [...m.images.map((i) => ({ inlineData: { mimeType: i.media_type, data: i.data } })), { text: m.text }],
      })),
      generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS },
    }),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error(providerError("Gemini", r.status, data));
  const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
  return (parts || []).map((p) => p.text || "").join("").trim();
}

/** Groq, OpenRouter, Mistral και άλλοι που μιλούν «OpenAI Chat Completions». */
async function callOpenAICompatible(env, system, messages) {
  const key = env.API_KEY;
  if (!key) throw new Error("Λείπει το API_KEY στον Worker.");
  if (!env.BASE_URL || !env.MODEL) throw new Error("Για PROVIDER=openai πρέπει να οριστούν BASE_URL και MODEL.");
  const base = env.BASE_URL.replace(/\/+$/, "");
  const r = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: env.MODEL,
      max_tokens: MAX_OUTPUT_TOKENS,
      messages: [
        { role: "system", content: system },
        ...messages.map((m) => ({
          role: m.role,
          content: m.images.length
            ? [
                ...m.images.map((i) => ({ type: "image_url", image_url: { url: `data:${i.media_type};base64,${i.data}` } })),
                { type: "text", text: m.text },
              ]
            : m.text,
        })),
      ],
    }),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error(providerError("Πάροχος", r.status, data));
  const c = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  return (typeof c === "string" ? c : "").trim();
}
