import { afterEach, describe, expect, it, vi } from "vitest"
import { fallbackChannelPhotoUrl, withWorkingPhoto } from "../channelPhoto"

const channel = {
    channel_id: "UC123",
    org: "org",
    name: "name",
    group: "group",
    photo: "https://yt3.ggpht.com/photo",
}

const mockFetch = (response: Partial<Response> | Error) => {
    vi.stubGlobal("fetch", vi.fn(async () => {
        if (response instanceof Error) throw response
        return response
    }))
}

const imageResponse = (ok = true, contentType = "image/jpeg") => ({
    ok,
    headers: new Headers({ "content-type": contentType }),
})

describe("withWorkingPhoto", () => {
    afterEach(() => vi.unstubAllGlobals())

    it("keeps the photo when it loads", async () => {
        mockFetch(imageResponse())
        expect(await withWorkingPhoto(channel)).toEqual(channel)
    })

    it("falls back when the photo returns an error status", async () => {
        mockFetch(imageResponse(false))
        const result = await withWorkingPhoto(channel)
        expect(result.photo).toBe(fallbackChannelPhotoUrl("UC123"))
    })

    it("falls back when the response is not an image", async () => {
        mockFetch(imageResponse(true, "text/html"))
        const result = await withWorkingPhoto(channel)
        expect(result.photo).toBe(fallbackChannelPhotoUrl("UC123"))
    })

    it("falls back when the request throws", async () => {
        mockFetch(new Error("network"))
        const result = await withWorkingPhoto(channel)
        expect(result.photo).toBe(fallbackChannelPhotoUrl("UC123"))
    })

    it("falls back without fetching when there is no photo", async () => {
        mockFetch(imageResponse())
        const result = await withWorkingPhoto({ ...channel, photo: "" })
        expect(result.photo).toBe(fallbackChannelPhotoUrl("UC123"))
        expect(fetch).not.toHaveBeenCalled()
    })

    it("does not mutate the input channel", async () => {
        mockFetch(imageResponse(false))
        await withWorkingPhoto(channel)
        expect(channel.photo).toBe("https://yt3.ggpht.com/photo")
    })
})
