import { create } from 'zustand'
import * as maptilersdk from "@maptiler/sdk";


interface LocationStore {
    location: null | maptilersdk.GeocodingSearchResult
    setLocation: (data: maptilersdk.GeocodingSearchResult) => void
}


export const useLocationStore = create<LocationStore>((set) => ({
    location: null,
    setLocation: (data) => set({location: data})
}))