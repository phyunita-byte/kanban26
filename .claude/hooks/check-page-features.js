// PostToolUse hook: after Claude edits index.html, check the meeting reminder and
// the chat assistant are still there.
// Exit code 2 sends the message on stderr back to Claude.
"use strict";

const fs = require("fs");
const path = require("path");

const page = path.resolve(__dirname, "..", "..", "index.html");

const REQUIRED = {
  "the dialog element": 'id="meeting-dialog"',
  "the 10 second delay": "const MEETING_DELAY_MS = 10000;",
  "the call that opens it": '$("#meeting-dialog").showModal()',
  "the meeting time": "10:00 AM",
  "the meeting room": "Room 888",
  "the mandatory notice": "Attendance is mandatory",
  "the chat button": 'id="chat-launcher"',
  "the chat click handler": '$("#chat-launcher").addEventListener("click"',
  "the chat retrieval": "function answerQuestion(",
  "the spoken greeting": "speak(CHAT_GREETING)",
  "the greeting text": "Hi, I am your IT assistant. How can I help you?",
};

let input = "";
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("end", () => {
  const edited = JSON.parse(input).tool_input?.file_path;
  // Windows paths are not case-sensitive, and relative() takes that into account.
  if (!edited || path.relative(page, path.resolve(edited)) !== "") return;

  const html = fs.readFileSync(page, "utf8");
  const missing = Object.keys(REQUIRED).filter((name) => !html.includes(REQUIRED[name]));
  if (missing.length) {
    console.error(`index.html is missing: ${missing.join(", ")}. Restore it unless the user asked to change or remove it.`);
    process.exitCode = 2;
  }
});
