"use client";

import { useLocationStore } from "@/shared/stores";
import { FlagTriangleRight, HotelIcon, PlaneIcon, X } from "lucide-react";

export const CountrySidebar = () => {
  const { location } = useLocationStore();
  if (!location) return null;

  const country = location.features.find((item) =>
    item.place_type_name.includes("country"),
  )?.place_name_ru;
  console.log(country);

  return (
    <div className="relative z-20 p-8 ">
      <h1 className="font-bold text-2xl">{country}</h1>
      <div className="flex items-center flex-col xl:flex-row gap-3 mt-4">
        <button className="flex items-center gap-2 bg-green text-white w-full text-sm text-nowrap justify-center px-4 py-2 rounded-4xl">
          <FlagTriangleRight size={18} />
          Посещено
        </button>
        <button className="flex items-center gap-2 border border-border text-gray text-sm  text-nowrap  w-full  justify-center px-4 py-2 rounded-4xl">
          <X size={20} />
          Отменить путешествия
        </button>
      </div>
      <div className="mt-3 border-y border-border py-4 px-2 flex items-center gap-2">
        <PlaneIcon className="text-gray" />
        <p className="font-bold">
          Перелёт <span className="text-gray font-normal">от 40 000 ₽</span>
        </p>
      </div>
      <div className=" border-b border-border py-4 px-2 flex items-center gap-2">
        <HotelIcon className="text-gray" />
        <p className="font-bold">
          Отель <span className="text-gray font-normal">от 100 000 ₽</span>
        </p>
      </div>
      <p className="font-bold  border-b border-border py-4 px-2 flex items-center gap-2">
        <PlaneIcon className="text-accent" />
        через 23 дня
      </p>
    </div>
  );
};
