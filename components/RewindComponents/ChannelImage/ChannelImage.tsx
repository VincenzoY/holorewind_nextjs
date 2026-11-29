"use client"

import { useState } from "react"
import Image, { ImageProps } from "next/image"
import { Channel } from "@/lib/pocketbase/pocketbase"

interface ChannelImageProps extends Omit<ImageProps, "src" | "alt" | "onError"> {
    channel: Channel
    alt?: string
}

const fallbackUrl = (channelId: string) =>
    `https://holodex.net/statics/channelImg/${channelId}/100.png`

const ChannelImage: React.FC<ChannelImageProps> = ({ channel, alt, ...imageProps }) => {
    const [failedPhoto, setFailedPhoto] = useState<string | null>(null)
    const useFallback = !channel.photo || failedPhoto === channel.photo

    return (
        <Image
            {...imageProps}
            src={useFallback ? fallbackUrl(channel.channel_id) : channel.photo}
            alt={alt ?? `Photo for ${channel.name}`}
            onError={() => setFailedPhoto(channel.photo)}
        />
    )
}

export default ChannelImage
