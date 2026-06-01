import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  whatsapp: z.string().trim().min(10).max(20),
  business: z.string().trim().min(2).max(120),
  revenue: z.string().min(1).max(50),
  goal: z.string().trim().max(500).optional().or(z.literal("")),
});

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
    const SHEETS_KEY = process.env.GOOGLE_SHEETS_API_KEY;
    const SHEET_ID = process.env.UP23_LEADS_SHEET_ID;

    // Best-effort: push to Google Sheets if connector is configured
    if (LOVABLE_API_KEY && SHEETS_KEY && SHEET_ID) {
      try {
        const row = [
          new Date().toISOString(),
          data.name,
          data.whatsapp,
          data.business,
          data.revenue,
          data.goal ?? "",
        ];
        const url = `https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/${SHEET_ID}/values/Leads!A:F:append?valueInputOption=USER_ENTERED`;
        await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${LOVABLE_API_KEY}`,
            "X-Connection-Api-Key": SHEETS_KEY,
          },
          body: JSON.stringify({ values: [row] }),
        });
      } catch (err) {
        console.error("Sheets append failed:", err);
      }
    }
    return { ok: true };
  });
