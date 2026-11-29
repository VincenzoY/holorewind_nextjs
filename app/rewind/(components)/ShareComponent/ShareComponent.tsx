"use client"

import { RewindContext } from '../../(context)/RewindContext';
import { useContext, useState } from 'react';
import { RewindDataType } from '@/lib/rewind/rewindData/rewindData';
import { createRewind, fetchChannelByChannelIds } from '@/lib/pocketbase/utils';
import LinkIcon from '@/components/Icons/LinkIcon/LinkIcon';
import { toast } from 'react-toastify';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import TwitterLogo from '@/components/Icons/TwitterIcon/TwitterIcon';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import RewindShareImage from './RewindShareImage';

interface ShareComponentProps {
    rewindId?: string
}

export default function ShareComponent({ rewindId: rewindIdParam }: ShareComponentProps) {
    const rewindData = useContext(RewindContext) as RewindDataType
    const { filter } = rewindData
    // initial launch didn't include viewsPerChannel so must keep watchTimePerChannel for back compat
    const { channel_watch_time: watchTimePerChannel, channel_unique_views: uniqueViewsPerChannel} = rewindData
    const dataPerChannel: Array<{ key: number, channel_id: string }> = uniqueViewsPerChannel ?? watchTimePerChannel

    const topChannelIds = dataPerChannel.slice(0, 10).map(item => item.channel_id)
    const { data: channels } = useQuery({
        queryKey: ['fetchChannels', topChannelIds],
        queryFn: () => fetchChannelByChannelIds(topChannelIds)
    })

    const [rewindId, setRewindId] = useState(rewindIdParam)
    const [_, setStorageRewindId] = useLocalStorage<string>("rewindId")

    const createRewindUrl = async () => {
        if (rewindId) { return getRewindUrl(rewindId) }

        const rewind = await createRewind(rewindData)
        setRewindId(rewind.id)
        setStorageRewindId(rewind.id)
        return getRewindUrl(rewind.id)
    }

    const shareLinkOnTwitter = async () => {
        const rewindUrl = await createRewindUrl()

        const twitterUrl = new URL("https://twitter.com/intent/tweet")
        twitterUrl.searchParams.append('text', 'This is the VTubers I was watching this year. Find yours too!')
        twitterUrl.searchParams.append('hashtags', 'HoloRewind');
        twitterUrl.searchParams.append('url', rewindUrl);

        const newWindow = window.open(twitterUrl, '_blank', 'noopener,noreferrer')
        if (newWindow) newWindow.opener = null
    }

    const followOnTwitter = () => {
        const newWindow = window.open('https://twitter.com/vincen2o_', '_blank', 'noopener,noreferrer')
        if (newWindow) newWindow.opener = null
    }

    const router = useRouter()

    return (
        <>
            <div className='flex flex-col gap-4 items-start justify-center min-h-dvh pt-16 pb-16'>
                <span className="border-t-4 border-b-4 border-ame-gold border-solid text-page-white p-2 text-2xl">
                    <b>Share your HoloRewind</b>
                </span>
                <div className="inline-grid gap-6 xl:grid-cols-2 grid-cols-1">
                    {channels && (
                        <div className="[zoom:0.25] sm:[zoom:0.35] lg:[zoom:0.4]">
                            <RewindShareImage rewind={rewindData} channels={channels} />
                        </div>
                    )}
                    <div>
                        <div className='flex flex-col gap-4'>
                            <ShareButton 
                                onClick={async () => await copyToClipboard(await createRewindUrl())}
                            >
                                <LinkIcon width={24} height={24}/> Create Shareable Link
                            </ShareButton>
                            <ShareButton 
                                onClick={shareLinkOnTwitter}
                            >
                                <TwitterLogo width={24} height={24}/> Share on Twitter
                            </ShareButton>
                            {filter &&
                                <ShareButton 
                                    onClick={async () => await copyToClipboard(await createFilteredRewindUrl(filter))}
                                >
                                    <LinkIcon width={24} height={24}/> Share your Filter
                                </ShareButton>
                            }
                            <ShareButton 
                                onClick={() => router.push('/customize')}
                            >
                                Customize Rewind Filters
                            </ShareButton>
                            <ShareButton 
                                onClick={followOnTwitter}
                            >
                                Follow me on Twitter :D
                            </ShareButton>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

const ShareButton = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    return (
        <button 
            className='
                p-2 text-ame-gold rounded-sm transition-colors bg-[#3C3C3C] hover:bg-zinc-600 disabled:bg-zinc-800 disabled:cursor-wait disabled:opacity-75
                flex items-center justify-center text-xl gap-2 fill-ame-gold
            ' 
            {...props}
        />
    )
}

async function copyToClipboard(text: string) {
    await toast.promise(
        navigator.clipboard.writeText(text),
        {
            success: {
                render() {
                    return "Copied to Clipboard!"
                }
            },
            error: {
                render({data}: {data: any}) {
                    // When the promise reject, data will contains the error
                    return data.message
                }
            }
        }
    )
}

function getRewindUrl(rewindId: string) {
    return (
        process.env.NODE_ENV === "production" ? 
        `https://${window.location.host}/rewind/${rewindId}` :
        `http://${window.location.host}/rewind/${rewindId}`
    )
}

const createFilteredRewindUrl = (filterId: string) => {
    return (
        process.env.NODE_ENV === "production" ? 
        `https://${window.location.host}/create-rewind?filter=${filterId}` :
        `http://${window.location.host}/create-rewind?filter=${filterId}`
    )
}