export type DataItemSourceType = "discord";
export type DataItemContentType = "note" | "link" | "image" | "video" | "file" | "mixed";
export type DataItemStatus = "raw";
export type DataItemAttachment = {
    id: string;
    name: string | null;
    url: string;
    contentType: string | null;
    size: number;
};
export type DataItem = {
    sourceType: DataItemSourceType;
    contentType: DataItemContentType;
    rawContent: string;
    sourceUrl: string;
    title: string;
    status: DataItemStatus;
    metadata: {
        discord: {
            messageId: string;
            channelId: string;
            guildId: string | null;
            authorId: string;
            authorUsername: string;
            createdAt: string;
            attachments: DataItemAttachment[];
        };
    };
};
//# sourceMappingURL=dataItem.d.ts.map