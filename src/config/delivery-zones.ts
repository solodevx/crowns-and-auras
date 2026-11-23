export type DeliveryZone = {
  id: string; // stable label used in code, never shown to customers
  name: string; // saved on each order
  fee: number; // whole naira. 0, because the customer pays the rider on arrival
};

// Delivery is within Lagos and the customer pays the rider when the order
// arrives, so there is a single zone with no fee.
export const DEFAULT_DELIVERY_ZONE_ID = "lagos";

export const deliveryZones: DeliveryZone[] = [
  { id: DEFAULT_DELIVERY_ZONE_ID, name: "Lagos", fee: 0 },
];

export function getDeliveryZone(zoneId: string): DeliveryZone | undefined {
  return deliveryZones.find((zone) => zone.id === zoneId);
}