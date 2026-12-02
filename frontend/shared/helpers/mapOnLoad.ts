import * as maptilersdk from "@maptiler/sdk";

export async function mapOnLoad(map: maptilersdk.Map) {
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
    
    return data
}