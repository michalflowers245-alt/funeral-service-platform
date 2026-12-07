export interface POI {
  id: string;
  name: string;
  type: string;
  location: {
    lat: number;
    lng: number;
  };
  address: string;
  tel: string;
  distance: number;
}

/**
 * Synthetic records for interface previews only. These are not service providers,
 * phone numbers, verified addresses, live search results, or distance calculations.
 */
export const GLOBAL_MOCK_POIS: POI[] = [
  {
    id: "demo-01",
    name: "示例服务点 A（演示数据）",
    type: "演示记录",
    location: { lat: 0, lng: 0 },
    address: "示例地址；不对应真实服务点",
    tel: "",
    distance: -1,
  },
  {
    id: "demo-02",
    name: "示例服务点 B（演示数据）",
    type: "演示记录",
    location: { lat: 0, lng: 0 },
    address: "示例地址；不对应真实服务点",
    tel: "",
    distance: -1,
  },
];

export async function searchGlobalNearby(): Promise<POI[]> {
  return GLOBAL_MOCK_POIS;
}

export async function searchGlobalByKeyword(keyword: string): Promise<POI[]> {
  const normalized = keyword.trim().toLocaleLowerCase();
  if (!normalized) return GLOBAL_MOCK_POIS;

  return GLOBAL_MOCK_POIS.filter((poi) =>
    `${poi.name} ${poi.type} ${poi.address}`.toLocaleLowerCase().includes(normalized),
  );
}
