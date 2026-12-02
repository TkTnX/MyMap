/* eslint-disable @typescript-eslint/no-explicit-any */
import * as maptilersdk from "@maptiler/sdk";

export async function mapOnClick(
  data: any,
  map: maptilersdk.Map,
  e: maptilersdk.MapEventSDK<"click">,
) {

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
    const countryCode = country.properties.country_code.toUpperCase();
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

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //   @ts-ignore
    map.getSource("selected-country")?.setData({
      type: "FeatureCollection",
      features: [selectedFeature],
    });

    return result;
  } catch (error) {
    console.error("Reverse geocoding failed: ", error);
  }
}
