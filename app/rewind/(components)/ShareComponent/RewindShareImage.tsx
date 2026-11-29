import ChannelImage from "@/components/RewindComponents/ChannelImage/ChannelImage"
import MainLogo from "@/components/Icons/MainLogo/MainLogo"
import { Channel } from "@/lib/pocketbase/pocketbase"
import { RewindDataType } from "@/lib/rewind/rewindData/rewindData"

interface RewindShareImageProps {
    rewind: RewindDataType
    channels: Record<string, Channel>
}

export default function RewindShareImage({rewind, channels}: RewindShareImageProps) {
    const {
        year,
        total_view_count: totalViews,
        total_unique_videos_viewed: uniqueViews,
        total_channel_count: channelCount,
        channel_watch_time: watchTimePerChannel,
        channel_unique_views: uniqueViewsPerChannel,
    } = rewind
    const dataPerChannel: Array<{key: number, channel_id: string}> = (uniqueViewsPerChannel ?? watchTimePerChannel).slice(0, 10)

    return (
        <div className="flex h-[785px] bg-[#181818] text-[#f4f6f8] w-[1500px] p-[2.6rem] border-8 border-solid border-file-white rounded-3xl">
            <div className="flex w-full h-full">
                <div className='flex flex-col justify-between'>
                    {
                        dataPerChannel.slice(0, 3).map((item) => {
                            const channel = channels[item.channel_id]

                            return (
                                <ChannelImage
                                    width={208}
                                    height={208}
                                    channel={channel}
                                    className="w-52 rounded-md"
                                    key={channel.channel_id}
                                />
                            )
                        })
                    }
                </div>
                <div className='flex flex-col h-full w-[1176.8px] ml-8'>
                    <div className="flex w-full justify-between items-end">
                        <MainLogo className="text-9xl font-bold"/>
                        {year && <h4 className="text-4xl font-bold">({year})</h4>}
                    </div>

                    <div className='h-3 w-full bg-[#3C3C3C] shrink-0 my-4'/>
                    <div className="flex justify-between items-center">
                        <div className="flex items-end">
                            <h3 className="text-7xl font-bold text-[#F6CA77] pr-2">{uniqueViews}</h3>
                            <h4 className="text-5xl font-bold">videos</h4>
                        </div>
                        <div className="flex items-end">
                            <h3 className="text-7xl font-bold text-[#F6CA77] pr-2">{totalViews}</h3>
                            <h4 className="text-5xl font-bold">views</h4>
                        </div>
                        <div className="flex items-end">
                            <h3 className="text-7xl font-bold text-[#F6CA77] pr-2">{channelCount}</h3>
                            <h4 className="text-5xl font-bold">channels</h4>
                        </div>
                    </div>
                    <div className='h-3 w-full bg-[#3C3C3C] shrink-0 my-4'/>
                    <div className="grow flex flex-col">
                        <h3 className="text-5xl font-bold my-2">Top Channels</h3>
                        <div className='flex my-4'>
                            <ChannelsColumn channelData={dataPerChannel.filter((_, i) => i % 2 === 0)} channels={channels}/>
                            <ChannelsColumn channelData={dataPerChannel.filter((_, i) => i % 2 === 1)} channels={channels}/>
                        </div>
                    </div>
                    <p className='text-4xl'>Find yours @ holorewind.com</p>
                </div>
            </div>
        </div>
    )
}

const ChannelsColumn = ({channelData, channels}: {channelData: Array<{key: number, channel_id: string}>, channels: Record<string, Channel>}) => {
    return (
        <div className='flex flex-col w-1/2'>
            {channelData.slice(0, 10).map((item) => {
                const channel = channels[item.channel_id]
                return (
                    <div className='text-3xl mb-2 block line-clamp-1' key={channel.channel_id}>{channel.name}</div>
                )
            })}
        </div>
    )
}
