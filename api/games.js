// api/games.js
// מחזיק קאש של אירועים (כדורגל וכדורסל) ומחזיר אותם לפרונט

let cache = {
  football: { ts: null, events: [] },
  basketball: { ts: null, events: [] }
};

export default async function handler(req, res) {
  try {
    const { sport = "football" } = req.query;

    if (!["football", "basketball"].includes(sport)) {
      return res.status(400).json({ error: "Invalid sport" });
    }

    const { ts, events } = cache[sport];

    res.status(200).json({
      success: true,
      sport,
      last_update: ts,
      events: events || []
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

// פונקציה פנימית לעדכון הקאש (נקראת מהקרון)
export function updateEvents(sport, events) {
  cache[sport] = {
    ts: new Date().toISOString(),
    events
  };
}

