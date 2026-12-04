"use client";
import { COUNTRIES } from "@/shared/constants";
import { useLocationStore } from "@/shared/stores";
import { Search } from "lucide-react";

export const Header = () => {
  const { location } = useLocationStore();
  const country = location?.features.find((feature) =>
    feature.place_type.includes("country"),
  );
  const continent = location?.features.find((item) =>
    item.place_type.includes("continental_marine"),
  );
  const countriesCount = COUNTRIES.find((country) =>
    country.continent.includes(continent?.text_ru || ""),
  )?.countriesCount;
  return (
    <header className="absolute top-0 z-10 left-0 right-0  py-5 px-20">
      <div className="relative flex-col xl:flex-row z-20 flex items-center justify-between  ">
        <div>
          <h1 className="text-4xl font-semibold">
            {country ? `Вы выбрали ${country?.text_ru}` : "Выберите страну"}
          </h1>
          {continent && (
            <p className="text-gray">
              Вы посетили <span className="text-text font-bold">0</span> стран в{" "}
              {continent?.text_ru} из{" "}
              <span className="text-text font-bold">{countriesCount}</span>
            </p>
          )}
        </div>

        <form className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Введите название страны..."
            className="focus:outline-none"
          />
          <button type="submit">
            <Search className="text-gray" />
          </button>
        </form>
      </div>

      <div
        className="pointer-events-none absolute inset-0 backdrop-blur-md bg-linear-to-b from-[#e0e0e1]/80 via-[#e0e0e1]/40 to-transparent mask-[linear-gradient(to_bottom,black_0%,black_80%,transparent_100%)]
        "
      />
    </header>
  );
};
