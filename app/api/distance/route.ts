import { NextResponse } from "next/server";

interface Coordinates {
  lat: number;
  lon: number;
  label: string;
}

const SRI_LANKA_HUBS: Record<string, Coordinates> = {
  "colombo airport": { lat: 7.1808, lon: 79.8841, label: "Bandaranaike International Airport (BIA)" },
  "bia": { lat: 7.1808, lon: 79.8841, label: "Bandaranaike International Airport (BIA)" },
  "katunayake": { lat: 7.1808, lon: 79.8841, label: "Katunayake Airport (BIA)" },
  "colombo": { lat: 6.9271, lon: 79.8612, label: "Colombo, Sri Lanka" },
  "kandy": { lat: 7.2906, lon: 80.6337, label: "Kandy, Sri Lanka" },
  "ella": { lat: 6.8667, lon: 81.0466, label: "Ella, Sri Lanka" },
  "sigiriya": { lat: 7.957, lon: 80.7603, label: "Sigiriya, Sri Lanka" },
  "dambulla": { lat: 7.8742, lon: 80.6511, label: "Dambulla, Sri Lanka" },
  "nuwara eliya": { lat: 6.9497, lon: 80.7891, label: "Nuwara Eliya, Sri Lanka" },
  "galle": { lat: 6.0535, lon: 80.221, label: "Galle, Sri Lanka" },
  "mirissa": { lat: 5.9483, lon: 80.4716, label: "Mirissa, Sri Lanka" },
  "weligama": { lat: 5.975, lon: 80.4297, label: "Weligama, Sri Lanka" },
  "ahangama": { lat: 5.9739, lon: 80.3622, label: "Ahangama, Sri Lanka" },
  "hiriketiya": { lat: 5.9633, lon: 80.7069, label: "Hiriketiya, Sri Lanka" },
  "unawatuna": { lat: 6.0174, lon: 80.2489, label: "Unawatuna, Sri Lanka" },
  "bentota": { lat: 6.4211, lon: 79.996, label: "Bentota, Sri Lanka" },
  "hikkaduwa": { lat: 6.1395, lon: 80.1063, label: "Hikkaduwa, Sri Lanka" },
  "arugam bay": { lat: 6.8406, lon: 81.8368, label: "Arugam Bay, Sri Lanka" },
  "trincomalee": { lat: 8.5874, lon: 81.2152, label: "Trincomalee, Sri Lanka" },
  "anuradhapura": { lat: 8.3114, lon: 80.4037, label: "Anuradhapura, Sri Lanka" },
  "polonnaruwa": { lat: 7.9403, lon: 81.0188, label: "Polonnaruwa, Sri Lanka" },
  "yala": { lat: 6.3698, lon: 81.5046, label: "Yala / Tissamaharama, Sri Lanka" },
  "negombo": { lat: 7.2008, lon: 79.8737, label: "Negombo, Sri Lanka" },
  "pinnawala": { lat: 7.3006, lon: 80.3872, label: "Pinnawala, Sri Lanka" },
};

function findKnownHub(query: string): Coordinates | null {
  const normalized = query.toLowerCase().trim();
  for (const [key, coords] of Object.entries(SRI_LANKA_HUBS)) {
    if (normalized === key || normalized.includes(key)) {
      return coords;
    }
  }
  return null;
}

async function resolveLocation(place: string): Promise<Coordinates | null> {
  const known = findKnownHub(place);
  if (known) return known;

  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", `${place}, Sri Lanka`);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "1");
  url.searchParams.set("countrycodes", "lk");

  const res = await fetch(url.toString(), {
    headers: {
      "User-Agent": "Taxi4You-SriLanka-QuoteEngine/1.0",
      "Accept-Language": "en",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const results = await res.json();
  if (!Array.isArray(results) || results.length === 0) return null;

  return {
    lat: Number(results[0].lat),
    lon: Number(results[0].lon),
    label: results[0].display_name ?? place,
  };
}

function formatDuration(seconds: number): string {
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes} mins`;
  if (minutes === 0) return `${hours} hr`;
  return `${hours} hr ${minutes} mins`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pickup = searchParams.get("pickup")?.trim();
  const dropoff = searchParams.get("dropoff")?.trim();

  if (!pickup || !dropoff) {
    return NextResponse.json(
      { error: "Pickup and drop-off are required" },
      { status: 400 }
    );
  }

  try {
    const [origin, destination] = await Promise.all([
      resolveLocation(pickup),
      resolveLocation(dropoff),
    ]);

    if (!origin || !destination) {
      return NextResponse.json(
        { error: "Location not recognized in Sri Lanka" },
        { status: 404 }
      );
    }

    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${origin.lon},${origin.lat};${destination.lon},${destination.lat}?overview=false`;
    const routeRes = await fetch(osrmUrl, { cache: "no-store" });
    const routeData = await routeRes.json();

    const route = routeData?.routes?.[0];
    if (routeData?.code !== "Ok" || !route) {
      return NextResponse.json(
        { error: "Driving route unavailable between those points" },
        { status: 404 }
      );
    }

    const km = Number((route.distance / 1000).toFixed(1));
    const durationText = formatDuration(route.duration);

    return NextResponse.json({
      km,
      durationText,
      resolvedOrigin: origin.label,
      resolvedDestination: destination.label,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to calculate live route distance" },
      { status: 500 }
    );
  }
}