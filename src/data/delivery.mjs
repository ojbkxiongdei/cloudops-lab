const topics = ["一对一课程咨询", "企业云架构咨询", "留学生作业辅导", "出海独立站运维", "其他项目合作"];

export async function sendRequest(url, payload, site, send = fetch) {
  const hosted = new URL(url).hostname === "formsubmit.co";
  if (payload.website || !topics[payload.category]) return "failed";
  // All entry points use the same verified form URL. Keep the actual page as a separate field.
  const body = hosted
    ? {
        _url: site,
        _subject: "[CloudOps Lab] " + topics[payload.category] + " · " + payload.requestId.slice(0, 8),
        _template: "table",
        _honey: "",
        service: topics[payload.category],
        email: payload.email.trim(),
        name: payload.name.trim() || "—",
        message: payload.message.trim(),
        source: payload.page,
        language: payload.language,
        reference: payload.requestId,
      }
    : payload;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const res = await send(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      credentials: "omit",
      referrerPolicy: "origin",
      redirect: "error",
      signal: controller.signal,
    });
    if (res.status === 429) return "limited";
    if (!res.ok) return "failed";
    const data = await res.json();
    if (hosted) {
      if (data.success === true || data.success === "true") return "accepted";
      if (/needs activation|activate form/i.test(data.message || "")) return "activation";
      return "failed";
    }
    return data.accepted === true && data.requestId === payload.requestId ? "accepted" : "failed";
  } finally {
    clearTimeout(timer);
  }
}
