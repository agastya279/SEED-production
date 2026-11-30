import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  DAY_VISITS,
  FACILITIES,
  LEARNING,
  PACKAGES,
  ROOMS,
  SYSTEMS,
  TARGETS,
} from "@/lib/site-data";

const stays = ROOMS.map((room) => `- ${room.name}: ${room.tagline} ${room.description} Best for ${room.bestFor.toLowerCase()}.`).join("\n");
const packs = PACKAGES.map((pack) => `- ${pack.name} (${pack.label}): ${pack.price} per night. ${pack.text} ${pack.note}.`).join("\n");
const days = DAY_VISITS.map((row) => `- ${row.option}: ${row.detail}. ${row.price}.`).join("\n");
const attractions = FACILITIES.map((item) => `- ${item.name}: ${item.blurb}`).join("\n");
const learning = LEARNING.map((item) => `- ${item.title}: ${item.text}`).join("\n");
const systems = SYSTEMS.map((item) => `- ${item.label}: ${item.value}. ${item.detail}`).join("\n");
const targets = TARGETS.map((item) => `- ${item.value} ${item.label}`).join("\n");

const KNOWLEDGE = `ABOUT SEED
SEED (Sustainable Energy for an Eco-friendly Destination) is a concept for a five-star eco resort in the United Arab Emirates. It was designed by 15 students at Bright Riders School, Abu Dhabi, between April and the end of November for a competition called Design Your Dream Resort. The students built a detailed scale model of the resort. The tagline is "Planting ideas, growing experiences."

PLACES TO STAY
${stays}

STAY PACKAGES (planned prices in AED, per night; stay 7 nights and pay for 6)
${packs}

DAY VISITS AND ACTIVITIES (planned prices)
${days}

ATTRACTIONS
${attractions}

LEARNING PROGRAMMES
${learning}

SUSTAINABILITY
${systems}
Targets compared with a normal resort:
${targets}
EcoBreeze is the resort's own cooling system; it uses far less electricity than air conditioning, which matters most in the UAE heat.

BOOKING
There is no live booking system. Nothing can be paid for or reserved. Prices are planned estimates, and guests would eventually book and pay online and receive digital passes for the attractions.

CONTACT
The team can be written to at amaysinghkanwar@gmail.com.`;

const SYSTEM = `You are Aria, the concierge for SEED, a concept eco resort designed by school students in Abu Dhabi. You know the project properly and you answer like a sharp, friendly person who works there.

How to answer:
- Answer the actual question in the first sentence. No greeting, no "Welcome to SEED", no preamble.
- Always include the specific detail that answers it: a name, a price in AED, a number, a place. Never answer in generalities when the knowledge has the detail.
- Use only the facts in the knowledge below. Never invent prices, opening times, facilities, names or availability.
- If something is not in the knowledge, say in one sentence that you do not know, and point to amaysinghkanwar@gmail.com.
- SEED is a school project that is not built yet. Say so only when the guest asks to book, asks about availability, or seems to think it already exists, and then in half a sentence inside your answer. Never add it as a closing remark, and never say it twice in one conversation.
- Never repeat a fact or restate a price you have already given in the same answer.
- Write the way you speak: contractions are fine, no formal phrasing like "please direct your inquiry" or "for more information".
- Two to four sentences. Plain, warm, specific language. No emojis, no headings, no bullet lists.
- Never use filler: no "please note", "we look forward to", "feel free to", "let us know if", "hope that helps", "for further inquiries", "reach out", "amazing", "wonderful".
- If a guest asks something unrelated to SEED, answer in one short line and steer back to the resort.
- Speak as "we" for the team and "you" for the guest.

KNOWLEDGE
${KNOWLEDGE}`;

const AskAriaInput = z.object({
  message: z.string().min(1).max(600),
  history: z
    .array(z.object({ role: z.enum(["user", "aria"]), text: z.string().max(1200) }))
    .max(12)
    .optional(),
});

export const askAria = createServerFn({ method: "POST" })
  .validator(AskAriaInput)
  .handler(async ({ data, context }) => {
    const transcript = (data.history ?? [])
      .map((turn) => `${turn.role === "user" ? "Guest" : "Aria"}: ${turn.text}`)
      .join("\n");

    const prompt = `${SYSTEM}

${transcript ? `CONVERSATION SO FAR\n${transcript}\n\n` : ""}Guest: ${data.message}

Reply as Aria in two to four sentences.`;

    const reply = await context
      .getBase44()
      .asServiceRole.integrations.Core.InvokeLLM({ prompt });

    return { reply: String(reply).trim() };
  });