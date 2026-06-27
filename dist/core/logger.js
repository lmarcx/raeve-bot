function formatContext(context) {
    if (!context || Object.keys(context).length === 0) {
        return "";
    }
    return ` ${JSON.stringify(context)}`;
}
function log(level, message, context) {
    const line = `[${new Date().toISOString()}] [${level.toUpperCase()}] ${message}${formatContext(context)}`;
    if (level === "error") {
        console.error(line);
        return;
    }
    if (level === "warn") {
        console.warn(line);
        return;
    }
    console.log(line);
}
export const logger = {
    info(message, context) {
        log("info", message, context);
    },
    warn(message, context) {
        log("warn", message, context);
    },
    error(message, context) {
        log("error", message, context);
    },
};
//# sourceMappingURL=logger.js.map