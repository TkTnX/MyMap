/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { useEffect, useRef } from "react";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import * as maptilersdk from "@maptiler/sdk";
import { mapOnClick, mapOnLoad } from "@/shared/helpers";
import { useLocationStore } from "@/shared/stores";

export const MyMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const { setLocation } = useLocationStore();

  useEffect(() => {
    if (!mapContainer.current) return;

    maptilersdk.config.apiKey = process.env.NEXT_PUBLIC_MAPTILER_API_KEY!;

    const map = new maptilersdk.Map({
      container: mapContainer.current,
      style: maptilersdk.MapStyle.DATAVIZ_V4.LIGHT,
      center: [13.39, 52.51],
      zoom: 2,
      language: "ru",
    });

    map.on("load", async () => {
      const data = await mapOnLoad(map);
      console.log(data);
      map.on("click", async (e) => {
        const res = await mapOnClick(data, map, e);

        if (res) {
          setLocation(res);
        }
      });
    });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div className="w-full h-screen">
      <div ref={mapContainer} className="w-full h-full" />
    </div>
  );
};
