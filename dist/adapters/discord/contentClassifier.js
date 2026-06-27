const urlPattern = /\bhttps?:\/\/[^\s<>()]+/i;
function isImage(attachment) {
    return attachment.contentType?.startsWith("image/") ?? false;
}
function isVideo(attachment) {
    return attachment.contentType?.startsWith("video/") ?? false;
}
export function mapDiscordAttachments(message) {
    return message.attachments.map((attachment) => ({
        id: attachment.id,
        name: attachment.name,
        url: attachment.url,
        contentType: attachment.contentType,
        size: attachment.size,
    }));
}
export function classifyDiscordMessage(message) {
    const hasText = message.content.trim().length > 0;
    const attachments = [...message.attachments.values()];
    const hasAttachments = attachments.length > 0;
    if (hasText && hasAttachments) {
        return "mixed";
    }
    if (hasAttachments) {
        const hasImages = attachments.some(isImage);
        const hasVideos = attachments.some(isVideo);
        const hasOtherFiles = attachments.some((attachment) => !isImage(attachment) && !isVideo(attachment));
        if ([hasImages, hasVideos, hasOtherFiles].filter(Boolean).length > 1) {
            return "mixed";
        }
        if (hasImages) {
            return "image";
        }
        if (hasVideos) {
            return "video";
        }
        return "file";
    }
    if (urlPattern.test(message.content)) {
        return "link";
    }
    return "note";
}
//# sourceMappingURL=contentClassifier.js.map