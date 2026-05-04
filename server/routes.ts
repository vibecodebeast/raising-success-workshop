import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";

const GHL_BASE = "https://services.leadconnectorhq.com";
const API_KEY = process.env.WEBINAR_GHL_API_KEY!;
const LOCATION_ID = process.env.GHL_LOCATION_ID!;
const PIPELINE_ID = process.env.GHL_PIPELINE_ID!;
const STAGE_REGISTERED = process.env.GHL_STAGE_WEBINAR_REGISTERED!;
const STAGE_ATTENDED = process.env.GHL_STAGE_WEBINAR_ATTENDED!;
const STAGE_NOSHOW = process.env.GHL_STAGE_WEBINAR_NOSHOW!;
const TAG_REGISTERED = process.env.GHL_TAG_REGISTERED!;
const TAG_ATTENDED = process.env.GHL_TAG_ATTENDED!;
const TAG_NOSHOW = process.env.GHL_TAG_NOSHOW!;
const TAG_SOURCE_WEBINAR = process.env.GHL_TAG_SOURCE_WEBINAR!;
const FIELD_WEBINAR_SOURCE = process.env.GHL_FIELD_WEBINAR_SOURCE!;
const FIELD_HOW_HEARD = process.env.GHL_FIELD_HOW_HEARD!;
const ZOOM_CUSTOM_VALUE_KEY = process.env.GHL_ZOOM_CUSTOM_VALUE_KEY || "zoom_webinar_link";

// 1-on-1 booking constants
const BOOKING_PIPELINE_ID = "aSmkN0KxR6WfblOmusYw";
const BOOKING_STAGE_ID    = "dbd31175-f3bd-490a-8cd9-f216e2042ebb";
const BOOKING_TAG_1ON1    = "1on1-booked";
const BOOKING_TAG_SOURCE  = "source-1on1-booking";
const BOOKING_FIELD_MEMBER = "VlkUmU2WWXqCNCXTMxWN"; // Is Member
const BOOKING_FIELD_HOW_HEARD = "b7o8KXJvXDwdUck0z4C2"; // How Heard
const BOOKING_CALENDAR_URL = process.env.BOOKING_CALENDAR_URL || "";

const ghlHeaders = {
  "Authorization": `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
  "Version": "2021-07-28",
};

async function ghlFetch(path: string, method: string, body?: object) {
  const res = await fetch(`${GHL_BASE}${path}`, {
    method,
    headers: ghlHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GHL ${method} ${path} → ${res.status}: ${text}`);
  }
  return res.json();
}

async function getZoomLink(): Promise<string> {
  const data = await ghlFetch(`/locations/${LOCATION_ID}/customValues`, "GET");
  const values: any[] = data?.customValues || [];
  const match = values.find(
    (v) => v.fieldKey === ZOOM_CUSTOM_VALUE_KEY || v.name?.toLowerCase().replace(/\s+/g, "_") === ZOOM_CUSTOM_VALUE_KEY
  );
  if (!match?.value) throw new Error(`GHL Custom Value '${ZOOM_CUSTOM_VALUE_KEY}' not found or empty.`);
  return match.value;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // POST /api/register — webinar registration → GHL upsert + pipeline + zoom redirect
  app.post("/api/register", async (req: Request, res: Response) => {
    try {
      const {
        firstName,
        lastName,
        email,
        phone,
        howHeard,
        hasKids,
        utm_source,
        utm_medium,
        utm_campaign,
      } = req.body;

      if (!firstName || !email || !phone) {
        return res.status(400).json({ error: "First name, email, and phone are required." });
      }

      // Fire GHL webhook — non-blocking, never fails registration
      fetch("https://services.leadconnectorhq.com/hooks/qOgJ629JKwuOL8ZeP4XS/webhook-trigger/3002b028-e602-4fa5-b766-be701bf444e1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, phone, howHeard, hasKids, utm_source, utm_medium, utm_campaign }),
      }).catch((err) => console.warn("[/api/register] Webhook fire failed:", err?.message));

      // Build custom fields
      const customFields: { id: string; value: string }[] = [
        { id: FIELD_WEBINAR_SOURCE, value: "Weekly Webinar" },
      ];
      if (howHeard) customFields.push({ id: FIELD_HOW_HEARD, value: howHeard });

      // 1. Upsert contact in GHL
      const contactPayload: Record<string, any> = {
        locationId: LOCATION_ID,
        firstName,
        ...(lastName ? { lastName } : {}),
        email,
        phone,
        customFields,
        tags: [TAG_REGISTERED, TAG_SOURCE_WEBINAR],
      };
      if (utm_source) contactPayload.source = utm_source;
      if (utm_medium) contactPayload.utmMedium = utm_medium;
      if (utm_campaign) contactPayload.utmCampaign = utm_campaign;

      const contactData = await ghlFetch("/contacts/upsert", "POST", contactPayload);
      const contactId = contactData?.contact?.id;
      if (!contactId) throw new Error("No contactId returned from GHL upsert.");

      // 2. Move to Webinar Registered pipeline stage (ignore duplicate opportunity errors)
      try {
        await ghlFetch("/opportunities/", "POST", {
          locationId: LOCATION_ID,
          pipelineId: PIPELINE_ID,
          pipelineStageId: STAGE_REGISTERED,
          contactId,
          status: "open",
          name: `${firstName} — Weekly Webinar`,
        });
      } catch (oppErr: any) {
        if (!oppErr?.message?.includes("duplicate")) throw oppErr;
        console.warn("[/api/register] Duplicate opportunity ignored for contact:", contactId);
      }

      // 3. Get Zoom link — try GHL Custom Value first, fall back to env var
      let zoomUrl: string | null = process.env.ZOOM_JOIN_URL || null;
      try {
        const ghlZoom = await getZoomLink();
        if (ghlZoom) zoomUrl = ghlZoom;
      } catch (zoomErr: any) {
        console.warn("[/api/register] GHL Zoom link not found, using ZOOM_JOIN_URL env var:", zoomErr?.message);
      }

      return res.json({ success: true, zoomUrl });

    } catch (err: any) {
      console.error("[/api/register]", err?.message);
      return res.status(500).json({ error: "Registration failed. Please try again." });
    }
  });

  // POST /api/book-1on1 — 1-on-1 booking → GHL contact upsert + pipeline + calendar redirect
  app.post("/api/book-1on1", async (req: Request, res: Response) => {
    try {
      const {
        parentName,
        email,
        phone,
        howHeard,
        childName,
        childAge,
        utm_source,
        utm_medium,
        utm_campaign,
      } = req.body;

      if (!parentName || !email || !phone) {
        return res.status(400).json({ error: "Name, email, and phone are required." });
      }

      // Split full name into first / last
      const nameParts = (parentName as string).trim().split(/\s+/);
      const firstName = nameParts[0] || "";
      const lastName  = nameParts.slice(1).join(" ") || "";

      // Build custom fields
      const customFields: { id: string; value: string }[] = [
        { id: BOOKING_FIELD_MEMBER, value: "No" },
      ];
      if (howHeard) customFields.push({ id: BOOKING_FIELD_HOW_HEARD, value: howHeard });

      // 1. Upsert contact in GHL
      const contactPayload: Record<string, any> = {
        locationId: LOCATION_ID,
        firstName,
        ...(lastName ? { lastName } : {}),
        email,
        phone,
        customFields,
        tags: [BOOKING_TAG_1ON1, BOOKING_TAG_SOURCE],
      };
      if (utm_source)   contactPayload.source      = utm_source;
      if (utm_medium)   contactPayload.utmMedium   = utm_medium;
      if (utm_campaign) contactPayload.utmCampaign = utm_campaign;

      const contactData = await ghlFetch("/contacts/upsert", "POST", contactPayload);
      const contactId = contactData?.contact?.id;
      if (!contactId) throw new Error("No contactId returned from GHL upsert.");

      // 2. Move into 1-on-1 pipeline stage (ignore duplicate opportunity errors)
      try {
        await ghlFetch("/opportunities/", "POST", {
          locationId: LOCATION_ID,
          pipelineId: BOOKING_PIPELINE_ID,
          pipelineStageId: BOOKING_STAGE_ID,
          contactId,
          status: "open",
          name: `${firstName}${lastName ? " " + lastName : ""} — 1-on-1 Session`,
        });
      } catch (oppErr: any) {
        if (!oppErr?.message?.includes("duplicate")) throw oppErr;
        console.warn("[/api/book-1on1] Duplicate opportunity ignored for contact:", contactId);
      }

      // 3. Build calendar URL with pre-filled query params
      let calendarUrl = BOOKING_CALENDAR_URL;
      if (calendarUrl) {
        const sep = calendarUrl.includes("?") ? "&" : "?";
        calendarUrl += `${sep}name=${encodeURIComponent(parentName)}&email=${encodeURIComponent(email)}`;
        if (childName) calendarUrl += `&a1=${encodeURIComponent(childName + (childAge ? ", age " + childAge : ""))}`;
      }

      return res.json({ success: true, calendarUrl });

    } catch (err: any) {
      console.error("[/api/book-1on1]", err?.message);
      return res.status(500).json({ error: "Booking failed. Please try again." });
    }
  });

  // POST /webhook/zoom — Zoom meeting attendance events
  app.post("/webhook/zoom", async (req: Request, res: Response) => {
    try {
      const { event, payload } = req.body;
      const participantEmail =
        payload?.object?.participant?.email ||
        payload?.object?.registrant?.email;

      if (!participantEmail) {
        return res.status(200).json({ ok: true, note: "No participant email" });
      }

      // Find GHL contact by email
      const searchData = await ghlFetch(
        `/contacts/?locationId=${LOCATION_ID}&email=${encodeURIComponent(participantEmail)}`,
        "GET"
      );
      const contact = searchData?.contacts?.[0];
      if (!contact) {
        return res.status(200).json({ ok: true, note: "Contact not found in GHL" });
      }

      const contactId = contact.id;
      const currentTags: string[] = contact.tags || [];

      if (event === "meeting.participant_joined") {
        const newTags = currentTags
          .filter((t: string) => t !== TAG_REGISTERED)
          .concat(TAG_ATTENDED);
        await ghlFetch(`/contacts/${contactId}`, "PUT", { tags: newTags });
        await ghlFetch("/opportunities/", "POST", {
          pipelineId: PIPELINE_ID,
          pipelineStageId: STAGE_ATTENDED,
          contactId,
          status: "open",
        });

      } else if (event === "meeting.ended") {
        if (currentTags.includes(TAG_REGISTERED)) {
          const newTags = currentTags
            .filter((t: string) => t !== TAG_REGISTERED)
            .concat(TAG_NOSHOW);
          await ghlFetch(`/contacts/${contactId}`, "PUT", { tags: newTags });
          await ghlFetch("/opportunities/", "POST", {
            pipelineId: PIPELINE_ID,
            pipelineStageId: STAGE_NOSHOW,
            contactId,
            status: "open",
          });
        }
      }

      return res.json({ ok: true });
    } catch (err: any) {
      console.error("[/webhook/zoom]", err?.message);
      return res.status(500).json({ error: "Zoom webhook error." });
    }
  });

  return httpServer;
}
