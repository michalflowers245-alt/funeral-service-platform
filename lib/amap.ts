export interface POI {
  id: string;
  name: string;
  type: string;
  location: { lat: number; lng: number };
  address: string;
  tel: string;
  distance: number;
}

interface AMapRecord {
  id?: string;
  name?: string;
  type?: string;
  location?: { lat?: number; lng?: number };
  address?: string | string[];
  tel?: string;
  distance?: number;
}

interface AMapSearchResult {
  info?: string;
  poiList?: { pois?: AMapRecord[] };
}

interface AMapPlaceSearch {
  searchNearBy(
    keyword: string,
    center: unknown,
    radius: number,
    callback: (status: string, result: AMapSearchResult) => void,
  ): void;
  search(keyword: string, callback: (status: string, result: AMapSearchResult) => void): void;
}

interface AMapApi {
  LngLat: new (lng: number, lat: number) => unknown;
  PlaceSearch: new (options: Record<string, unknown>) => AMapPlaceSearch;
  plugin: (plugins: string[], callback: () => void) => void;
}

interface AMapWindow extends Window {
  _AMapSecurityConfig?: { securityJsCode: string };
}

// Synthetic fallback examples only; these are not real providers or addresses.
export const MOCK_POIS: POI[] = [
  {
    id: "demo-sh-1",
    name: "示例服务点 A（演示数据）",
    type: "演示记录",
    location: { lat: 0, lng: 0 },
    address: "演示地址；不对应真实服务点",
    tel: "",
    distance: -1,
  },
  {
    id: "demo-sh-2",
    name: "示例服务点 B（演示数据）",
    type: "演示记录",
    location: { lat: 0, lng: 0 },
    address: "演示地址；不对应真实服务点",
    tel: "",
    distance: -1,
  },
  {
    id: "demo-sh-3",
    name: "示例服务点 C（演示数据）",
    type: "演示记录",
    location: { lat: 0, lng: 0 },
    address: "演示地址；不对应真实服务点",
    tel: "",
    distance: -1,
  },
];

let aMapInstance: AMapApi | null = null;
const AMAP_KEY = process.env.NEXT_PUBLIC_AMAP_KEY || "YOUR_AMAP_KEY_HERE";
const AMAP_SECURITY_CODE = process.env.NEXT_PUBLIC_AMAP_SECURITY_CODE || "YOUR_AMAP_SECURITY_CODE_HERE";

function toPOIs(records: AMapRecord[], fallbackDistance = -1): POI[] {
  return records.flatMap((record) => {
    const lat = record.location?.lat;
    const lng = record.location?.lng;
    if (typeof lat !== "number" || typeof lng !== "number") return [];

    return [{
      id: record.id || `${lat},${lng}`,
      name: record.name || "未命名地点",
      type: record.type || "",
      location: { lat, lng },
      address: Array.isArray(record.address) ? record.address.join("") : record.address || "",
      tel: record.tel || "",
      distance: typeof record.distance === "number" ? record.distance : fallbackDistance,
    }];
  });
}

export async function loadAMap(): Promise<AMapApi | null> {
  if (typeof window === "undefined") return null;
  if (aMapInstance) return aMapInstance;
  if (AMAP_KEY === "YOUR_AMAP_KEY_HERE") return null;

  try {
    const AMapLoader = (await import("@amap/amap-jsapi-loader")).default;
    (window as AMapWindow)._AMapSecurityConfig = { securityJsCode: AMAP_SECURITY_CODE };
    const loaded = await AMapLoader.load({
      key: AMAP_KEY,
      version: "2.0",
      plugins: ["AMap.PlaceSearch", "AMap.Geolocation"],
    });
    aMapInstance = loaded as unknown as AMapApi;
    return aMapInstance;
  } catch (error) {
    console.error("Failed to load AMap:", error);
    return null;
  }
}

export async function searchNearby(lat: number, lng: number, keyword = "殡仪馆"): Promise<POI[]> {
  const AMap = await loadAMap();
  if (!AMap) return MOCK_POIS;

  return new Promise((resolve) => {
    AMap.plugin(["AMap.PlaceSearch"], () => {
      const placeSearch = new AMap.PlaceSearch({ pageSize: 10, pageIndex: 1, extensions: "base" });
      placeSearch.searchNearBy(keyword, new AMap.LngLat(lng, lat), 50_000, (status, result) => {
        if (status === "complete" && result.info === "OK") resolve(toPOIs(result.poiList?.pois || []));
        else resolve([]);
      });
    });
  });
}

export async function searchByKeyword(keyword: string, city?: string): Promise<POI[]> {
  const AMap = await loadAMap();
  if (!AMap) {
    const query = keyword.trim().toLocaleLowerCase();
    return query
      ? MOCK_POIS.filter((poi) => `${poi.name} ${poi.address}`.toLocaleLowerCase().includes(query))
      : MOCK_POIS;
  }

  return new Promise((resolve) => {
    AMap.plugin(["AMap.PlaceSearch"], () => {
      const placeSearch = new AMap.PlaceSearch({ pageSize: 10, pageIndex: 1, extensions: "base", city: city || "全国" });
      placeSearch.search(keyword, (status, result) => {
        if (status === "complete" && result.info === "OK") resolve(toPOIs(result.poiList?.pois || []));
        else resolve([]);
      });
    });
  });
}
