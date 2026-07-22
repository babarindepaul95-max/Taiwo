import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = process.env.GEMINI_API_KEY 
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    })
  : null;

// In-memory data store for demo bookings and contact forms
interface Booking {
  id: string;
  serviceCategory: string;
  subService: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  createdAt: string;
  status: string;
}

interface Application {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  qualification: string;
  courseName: string;
  preferredSchedule: string;
  createdAt: string;
}

interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

const bookings: Booking[] = [];
const academyApplications: Application[] = [];
const contactMessages: ContactMessage[] = [];

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    company: "Healthopedia Home Care LTD",
    location: "Akure, Ondo State, Nigeria"
  });
});

// AI Health & Caregiving Assistant Endpoint
app.post("/api/gemini/care-assistant", async (req, res) => {
  try {
    const { prompt, context = "general", isVoice = false } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (!ai) {
      // Fallback response if API key is not yet set
      return res.json({
        reply: `Thank you for contacting Healthopedia Home Care LTD in Akure! For "${prompt.slice(0, 40)}", our care directors are ready to assist. You can reach us on 08062244744 or schedule a home visit online.`,
        isFallback: true
      });
    }

    const systemInstruction = `You are Healthopedia AI Voice & Care Assistant, a warm, professional, empathetic clinical advisor for Healthopedia Home Care LTD located in Akure, Ondo State, Nigeria.

Company Details & Services:
- Phone / Hotline: 08062244744
- WhatsApp: 08062244744
- Address: Plot 12, Careline Avenue, Off Oba Ile Road / Alagbaka Extension, Akure, Ondo State.
- Key Offerings:
  1. Elderly Residential & Nursing Home in Akure (24/7 care, dementia care, assisted living)
  2. In-Home Caregiver Deployment (live-in / daily trained caregivers across Ondo State)
  3. Healthopedia Caregiving Academy (Certified caregiver diploma, practical clinical training in Akure)
  4. Mobile Healthcare (At-home blood tests, doorstep lab results on WhatsApp, doctor visits, medication delivery)

${isVoice ? 'VOICE AGENT MODE: Keep your response extremely concise, natural, spoken, conversational (1-3 clear sentences, under 60 words). Avoid markdown symbols like asterisks or complex tables since this will be read aloud to the user.' : 'Keep responses structured, warm, concise (around 100-180 words) with helpful bullet points.'} Always maintain medical accuracy and advise contacting our Akure helpline on 08062244744 for emergencies.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Thank you for speaking with Healthopedia Home Care LTD in Akure. Please call us at 08062244744 for immediate assistance.";

    return res.json({ reply, isFallback: false });
  } catch (error: any) {
    console.error("Gemini Assistant Error:", error);
    return res.status(500).json({ 
      error: "Unable to process request with AI assistant right now.",
      fallbackReply: "We are currently experiencing high volume. Please call our Akure care helpline directly on 08062244744 or book an appointment online."
    });
  }
});

// Gemini TTS Endpoint
app.post("/api/gemini/tts", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    if (!ai) {
      return res.status(503).json({ error: "Gemini AI not initialized on server" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: `Say clearly in a compassionate nurse voice: ${text.slice(0, 300)}` }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return res.json({ audio: base64Audio, mimeType: "audio/wav" });
    }

    return res.status(500).json({ error: "No audio stream returned" });
  } catch (err: any) {
    console.error("TTS Endpoint Error:", err);
    return res.status(500).json({ error: err.message || "Failed to generate TTS audio" });
  }
});

// Book Appointment Route
app.post("/api/appointments", (req, res) => {
  const { serviceCategory, subService, fullName, phone, email, address, preferredDate, preferredTime, notes } = req.body;

  if (!fullName || !phone || !serviceCategory) {
    return res.status(400).json({ error: "Full name, phone number, and service category are required." });
  }

  const newBooking: Booking = {
    id: `HPH-${Math.floor(100000 + Math.random() * 900000)}`,
    serviceCategory,
    subService: subService || serviceCategory,
    fullName,
    phone,
    email: email || "N/A",
    address: address || "Akure, Ondo State",
    preferredDate: preferredDate || "As soon as possible",
    preferredTime: preferredTime || "Morning",
    notes: notes || "",
    createdAt: new Date().toISOString(),
    status: "Confirmed / Scheduled"
  };

  bookings.push(newBooking);

  res.json({
    success: true,
    message: "Your appointment request has been submitted successfully!",
    booking: newBooking
  });
});

// Academy Application Route
app.post("/api/academy-apply", (req, res) => {
  const { fullName, phone, email, qualification, courseName, preferredSchedule } = req.body;

  if (!fullName || !phone || !courseName) {
    return res.status(400).json({ error: "Full name, phone, and course selection are required." });
  }

  const newApplication: Application = {
    id: `HPA-${Math.floor(10000 + Math.random() * 90000)}`,
    fullName,
    phone,
    email: email || "N/A",
    qualification: qualification || "Secondary / SSCE",
    courseName,
    preferredSchedule: preferredSchedule || "Weekday Cohort",
    createdAt: new Date().toISOString()
  };

  academyApplications.push(newApplication);

  res.json({
    success: true,
    message: "Your application for the Healthopedia Caregiving Academy has been received!",
    application: newApplication
  });
});

// Contact Form Route
app.post("/api/contact", (req, res) => {
  const { fullName, email, phone, subject, message } = req.body;

  if (!fullName || !phone || !message) {
    return res.status(400).json({ error: "Name, phone, and message are required." });
  }

  const msg: ContactMessage = {
    id: `MSG-${Date.now()}`,
    fullName,
    email: email || "N/A",
    phone,
    subject: subject || "General Inquiry",
    message,
    createdAt: new Date().toISOString()
  };

  contactMessages.push(msg);

  res.json({
    success: true,
    message: "Thank you for contacting Healthopedia Home Care LTD. Our Akure team will get back to you shortly!",
    ticketId: msg.id
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Healthopedia Care server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();
