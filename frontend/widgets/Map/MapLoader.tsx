"use client";

import dynamic from "next/dynamic";

const MyMap = dynamic(() => import("./index").then((mod) => mod.MyMap), {
  ssr: false,
  loading: () => <div>Загрузка карты...</div>,
});

export default function MapLoader() {
  return <MyMap />;
}
