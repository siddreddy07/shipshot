// Emails the owner when someone sends a form, using Resend (resend.com).
// Does nothing until RESEND_API_KEY and CONTACT_EMAIL are set.
export async function notify(subject: string, text: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!key || !to) return;

  const answer = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    // this sender works without your own domain, but only to your Resend account's email
    body: JSON.stringify({ from: "shipshot <onboarding@resend.dev>", to, subject, text, reply_to: replyTo }),
  }).catch(() => null);

  // the form is already saved, so a failed email is only worth a note in the log
  if (!answer?.ok) console.error("shipshot: the email did not send", answer?.status ?? "");
}
