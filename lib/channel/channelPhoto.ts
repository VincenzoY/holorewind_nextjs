import { Channel } from "@/lib/pocketbase/pocketbase"

export const fallbackChannelPhotoUrl = (channelId: string) =>
    `https://holodex.net/statics/channelImg/${channelId}/100.png`

const PHOTO_CHECK_TIMEOUT_MS = 3000

const isLoadableImage = async (url: string) => {
    try {
        const res = await fetch(url, {
            method: "HEAD",
            signal: AbortSignal.timeout(PHOTO_CHECK_TIMEOUT_MS),
        })
        return res.ok && (res.headers.get("content-type") ?? "").startsWith("image/")
    } catch {
        return false
    }
}

// Server-side counterpart of ChannelImage's onError fallback, for places that
// can't react to image load errors (e.g. ImageResponse for the OpenGraph image)
export const withWorkingPhoto = async (channel: Channel): Promise<Channel> => {
    if (channel.photo && await isLoadableImage(channel.photo)) return channel

    return { ...channel, photo: fallbackChannelPhotoUrl(channel.channel_id) }
}
