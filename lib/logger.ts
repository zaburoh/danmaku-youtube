type LogLevel = "info" | "success" | "warning" | "error" | "debug"

const colors = {
  info: "\x1b[36m",    // Cyan
  success: "\x1b[32m", // Green
  warning: "\x1b[33m", // Yellow
  error: "\x1b[31m",   // Red
  debug: "\x1b[35m",   // Magenta
  reset: "\x1b[0m",
}

const emojis = {
  info: "ℹ️",
  success: "✅",
  warning: "⚠️",
  error: "❌",
  debug: "🔍",
}

function getTimestamp(): string {
  return new Date().toLocaleString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
}

function log(level: LogLevel, message: string, data?: unknown) {
  const timestamp = getTimestamp()
  const emoji = emojis[level]
  const color = colors[level]
  const reset = colors.reset

  const logMessage = `${color}[${timestamp}] ${emoji} [${level.toUpperCase()}]${reset} ${message}`
  
  console.log(logMessage)
  
  if (data !== undefined) {
    console.log(data)
  }
}

export const logger = {
  info: (message: string, data?: unknown) => log("info", message, data),
  success: (message: string, data?: unknown) => log("success", message, data),
  warning: (message: string, data?: unknown) => log("warning", message, data),
  error: (message: string, data?: unknown) => log("error", message, data),
  debug: (message: string, data?: unknown) => log("debug", message, data),
}
