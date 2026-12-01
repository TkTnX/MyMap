"use client";

import { useEffect, useRef } from "react";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import * as maptilersdk from "@maptiler/sdk";

export const MyMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    maptilersdk.config.apiKey = process.env.NEXT_PUBLIC_MAPTILER_API_KEY!;

    const map = new maptilersdk.Map({
      container: mapContainer.current,
      style: maptilersdk.MapStyle.DATAVIZ.DARK,
      center: [13.39, 52.51],
      zoom: 2,
      language: "ru",
    });

    map.on("load", async () => {
      const response = await fetch("/data/countries.geojson");
      const data = await response.json();
      map.addSource("selected-country", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [],
        },
      });

      map.addLayer({
        id: "selected-country-fill",
        type: "fill",
        source: "selected-country",
        paint: {
          "fill-color": "#facc15",
          "fill-opacity": 0.4,
        },
      });

      map.addLayer({
        id: "selected-country-outline",
        type: "line",
        source: "selected-country",
        paint: {
          "line-color": "#eab308",
          "line-width": 2,
        },
      });

      map.on("click", async (e) => {
        const { lng, lat } = e.lngLat;

        try {
          const result = await maptilersdk.geocoding.reverse([lng, lat]);

          const country = result.features.find((feature) =>
            feature.place_type.includes("country"),
          );

          if (!country) {
            console.log("Страна не найдена");
            return;
          }
          console.log("GeoJSON properties:", data.features[0].properties);
          const countryCode = country.properties.country_code.toUpperCase();
          console.log("MapTiler country code:", countryCode);
          const selectedFeature = data.features.find((feature: any) => {
            const props = feature.properties;

            const codes = [
              props.ISO_A2,
              props.ISO_A2_EH,
              props["ISO3166-1-Alpha-2"],
              props.iso_a2,
              props.country_code,
            ];

            return codes.some(
              (code) =>
                typeof code === "string" && code.toUpperCase() === countryCode,
            );
          });

          if (!selectedFeature) {
            console.log("Границы не найдены!");
            return;
          }

          map.getSource("selected-country").setData({
            type: "FeatureCollection",
            features: [selectedFeature],
          });

          console.log(country.text_ru);
        } catch (error) {
          console.error("Reverse geocoding failed: ", error);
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
