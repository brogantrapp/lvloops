"""Build the static LV Loops GeoJSON from prepared OSRM road polylines.

The encoded strings are build-time source data, not a runtime API dependency.
Run with: python3 scripts/prepare_routes.py
"""

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

ROUTES = [
    {
        "id": "northern-blue-mountain",
        "name": "Blue Mountain Northern Loop",
        "area": "Northern Lehigh Valley",
        "start": "Slatington, PA",
        "description": "A mountain-valley drive linking Slatington, Wind Gap, Stockertown and Nazareth.",
        "roadCharacteristics": "Public roads · surface not verified",
        "encoded": "{tuwFh|nlMqT~EsJaqAe~AgaDv~BsfIhHwjAkc@ceBfEklA|s@gtBEiqDhdB_kCnGkg@}]k`E`FazAkZsfAy@_aAnPeiAgGq_Bc{@tI@c`@y\\\\oBsJcd@o^wlD{Qwd@jPsXy^hbAirHboDotAaSiu@~GcjBik@bsAlc@vzAj~Dz`Cn`Clt@naBjjAt_@{[~t@bMxt@q@dyBvJjm@fj@re@u^lc@gVvkCzG|xB}FhwAmWpmA|Dp{@m|@lzA}DhxAxO|eAjYr_@ti@lKrRdx@ltCbmFpLfuAjTiF",
    },
    {
        "id": "south-whitehall-macungie",
        "name": "South Whitehall Country Loop",
        "area": "Southern Lehigh Valley",
        "start": "Macungie, PA",
        "description": "A rolling loop through Macungie, Schnecksville, Whitehall and Limeport.",
        "roadCharacteristics": "Public roads · surface not verified",
        "encoded": "mghvFxzclMfOyZmb@ca@mrAzl@atExD{d@ahBwd@h{AkbBbXcaBbfAwi@ppAk`B`SwlBhzA}{Bh_Amd@|uAzQwz@`_@ca@oL}l@d@s_B`Pu}@cRih@ha@gTcLg^ciA{`AuHssBzd@oXlD{v@lbB}y@b}AkfBhkGs_Cbn@ka@zHe]bpDifAxNg~@fTxHlXci@zmAf`@tc@|f@dh@~PdoBkBiNrDpKvQwMpu@~E`kA_VtWhu@z~BX~b@j\\\\rlAxf@|jAkUrH{Mjg@gWuFeQzRwu@rqB",
    },
    {
        "id": "easton-bangor-ridge",
        "name": "Easton & Bangor Ridge Loop",
        "area": "Eastern Lehigh Valley",
        "start": "Easton, PA",
        "description": "A ridge-and-river drive around Easton, Bangor, Stockertown and Bushkill Township.",
        "roadCharacteristics": "Public roads · surface not verified",
        "encoded": "_qjwF|j`jMvZnjGi}G|cJ_{DrBw{@lw@giAbDiuA|k@rD|I}f@p{A{|B_bCibAq~C_~Amb@ec@wwAm}@}rA{b@o~AvEaXyNmp@|\\\\sv@|MaeCzt@^jVlZxjAfKbGdi@pmBb{@zKxp@viAdl@laA|uBlvBvRzcAld@lu@sYlZ}i@lBww@pt@g|@zbEirCxe@iMlM}s@vn@aV~Lv]dXR",
    },
    {
        "id": "oley-valley-rural",
        "name": "Oley Valley Rural Loop",
        "area": "Western Lehigh Valley · Berks County",
        "start": "Topton, PA",
        "description": "A rural Berks County loop linking Topton, Oley and Unionville.",
        "roadCharacteristics": "Public roads · surface not verified",
        "encoded": "gyevFbl`mM~RkGjK|v@|k@z{@nr@rnCpo@zF|\\\\x^pj@|LlgA|qAvbApk@v_Br`FwHt_B`f@tJdp@qJdhAw{AzIzLxgAquAd\\\\ahAbn@md@dwBafAzyF}uAfk@q}@`vAcgA`j@_Ipu@{f@vvBrMxO|R`Ok[nc@dEnWatAoW`tAyh@{GqLpNsb@KyaBmQ{t@rf@aj@~HavAbgA{j@j}@{zFlvAikDteBwUxg@sBth@sdA~nAgJgJefAfzAun@`Lqi@uJvHu_Bw_Bs`FwbAqk@mgA}qAqj@}L}\\\\y^qo@{For@snCwj@ay@qLwy@_SjG",
    },
    {
        "id": "bethlehem-hellertown",
        "name": "Bethlehem & Hellertown Loop",
        "area": "Bethlehem and surrounding areas",
        "start": "Bethlehem, PA",
        "description": "A compact loop through Bethlehem, Hellertown and Lower Saucon Township.",
        "roadCharacteristics": "Public roads · surface not verified",
        "encoded": "sb|vFtkakMoAeGyCEEpFiUObAkqBf^gJtUcA~Hca@iAuh@rN_d@fLkAbW~HnmAcGrZnH~l@_EmBtAm]yV}`@uIsKyKox@_uAaLc^{Lq}@yJeZmCyTrK}wA{KvmAzBt[dK|[hMb_A`Lb^hn@deAbBly@ibAlDwSyHeNnB}Mnb@jAzi@yJ|j@xG|p@dAvcA}a@V",
    },
    {
        "id": "nazareth-saucon",
        "name": "Nazareth & Saucon Valley Loop",
        "area": "Nazareth and surrounding areas",
        "start": "Nazareth, PA",
        "description": "A Saucon Valley drive connecting Nazareth, Bethlehem Township and Hellertown.",
        "roadCharacteristics": "Public roads · surface not verified",
        "encoded": "uotwF`ftjM?oIb{@EnC_OvuAgiBzGbFjvEyLzv@|Vfg@`EhDjvB~WznApOzX`|@xv@t[pe@v~@de@xf@lq@tOnItmAmO~Hca@aAui@rQ_e@d_@pHloAaGrZnH~l@_E_m@~Dmm@yHaL{aBe}@erCiaBcdBssAgt@cK}`@wiAhyAmn@h_@el@bOaw@@yv@kXcbE`HiYaLOwInGfDacBx{BoC~Nc{@D?nI",
    },
    {
        "id": "nazareth-highway-ramps",
        "name": "PA 33 / PA 248 / US 22 Loop",
        "area": "Lower Nazareth Township · Northampton County",
        "start": "Nazareth Road / PA 248, Lower Nazareth Township",
        "description": "A highway-only loop using PA 248, PA 33 and US 22 and their connecting ramps.",
        "roadCharacteristics": "Highways and connecting ramps · public roads · surface not verified",
        "geometrySource": "OSRM and OpenStreetMap road-network geometry, stored locally",
        # The middle ramp section is OSM ways 145210585 and 1187794121,
        # both tagged highway=motorway_link in the public road network.
        "encodedParts": [
            r"}jowFnnojMA@QXsBvCaArA}E|GIJINNPXZb@d@rBtBPNTJRFRDX@TCVCRKPKxA{@^UZMZM^KZEZEZCZCb@@V@^DnCRxAHpCBvDE|EKrBChe@}@~AC",
            r"kzlwFlapjMnIRhBHX@\\Dn@Jh@LjEtAz@VVHTBLBRBb@?V?b@AzDa@x@W`M{D`@Gj@IZGb@CzHe@",
            r"evjwFt}ojM~Qa@~`@y@rAC|BJzBLR@PBPDNDNFLHJHJHHLHLHNHNDNDPBNBN@P@N?P?N?NANCLCPCNEPGLGLGLILIJKJKFMHKDMDMBM@M@M?MAKCMCKEKEKIKGIIIIIMIMGMEMGMEOEOEQCOCOCSAOAOAOIsD?u@",
            r"u|hwF~yojM@}B\\mI@S@QBQBODQBOFMDMDKFIDKFIHIHGFGHEJEJEHCJCHAJ?J?L?J@H@NDNFNFLFNJNJNNPNJNLNJPJTJTJTFRDRHXBVDR@RBR?N?P?NANANCNCNENELELGJGJIJIHIJIFIFKDOFOBMBM@M@oFNgBDa@@gOXgQ^}@Bic@|@iHLkBByXn@uIPkt@zA}DCsCMuBS}AYsAYgA]wAg@u@[qC_Bq@c@m@e@q@k@g@a@e@g@Ya@Uk@Ig@Am@Fm@Rk@X]ZS^I`@@\\JVPxCnC",
        ],
    },
]


def decode_polyline(encoded: str, precision: int = 5) -> list[list[float]]:
    # The source is JSON-escaped when copied from the routing response. Normalize
    # those escaped backslashes before decoding the actual polyline value.
    encoded = encoded.replace(chr(92) * 2, chr(92))
    factor = 10**precision
    coordinates: list[list[float]] = []
    index = 0
    lat = 0
    lng = 0
    while index < len(encoded):
        for axis in (0, 1):
            result = 0
            shift = 0
            while True:
                if index >= len(encoded):
                    raise ValueError("Truncated polyline")
                byte = ord(encoded[index]) - 63
                index += 1
                result |= (byte & 0x1F) << shift
                shift += 5
                if byte < 0x20:
                    break
            delta = ~(result >> 1) if result & 1 else result >> 1
            if axis == 0:
                lat += delta
            else:
                lng += delta
        coordinates.append([round(lng / factor, 6), round(lat / factor, 6)])
    return coordinates


def haversine_m(a: list[float], b: list[float]) -> float:
    lng1, lat1, lng2, lat2 = map(math.radians, [a[0], a[1], b[0], b[1]])
    dlat = lat2 - lat1
    dlng = lng2 - lng1
    h = math.sin(dlat / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlng / 2) ** 2
    return 6_371_008.8 * 2 * math.atan2(math.sqrt(h), math.sqrt(1 - h))


def distance_m(coordinates: list[list[float]]) -> float:
    return sum(haversine_m(a, b) for a, b in zip(coordinates, coordinates[1:]))


def main() -> None:
    features = []
    for route in ROUTES:
        encoded_parts = route.get("encodedParts") or [route["encoded"]]
        parts = [decode_polyline(encoded) for encoded in encoded_parts]
        coordinates = parts[0]
        for part in parts[1:]:
            if part[0] == coordinates[-1]:
                part = part[1:]
            coordinates.extend(part)
        if len(coordinates) < 2:
            raise ValueError(f"Route {route['id']} has insufficient geometry")
        # OSRM roundtrips normally close exactly. Keep a tiny closure correction
        # only when the snapped start and finish differ by a few metres.
        closure_error = haversine_m(coordinates[0], coordinates[-1])
        if closure_error > 0.5:
            if closure_error > 150:
                raise ValueError(f"Route {route['id']} is not closed: {closure_error:.1f} m")
            coordinates[-1] = coordinates[0]
        distance = distance_m(coordinates)
        # A transparent, consistent estimate: 30 mph average, no traffic or stops.
        duration = round(distance / 13.4112)
        properties = {
            key: value
            for key, value in route.items()
            if key not in {"encoded", "encodedParts"}
        }
        properties.update(
            {
                "end": route["start"],
                "distanceMeters": round(distance),
                "durationSeconds": duration,
                "durationBasis": "Estimated at 30 mph average; traffic and stops not included",
                "geometrySource": route.get(
                    "geometrySource", "OSRM road-network geometry, simplified and stored locally"
                ),
            }
        )
        features.append(
            {
                "type": "Feature",
                "properties": properties,
                "geometry": {"type": "LineString", "coordinates": coordinates},
            }
        )
        print(f"{route['id']}: {len(coordinates)} points, {distance / 1609.344:.1f} mi, {duration / 60:.0f} min")

    output = ROOT / "src" / "data" / "routes.json"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps({"type": "FeatureCollection", "features": features}, indent=2) + "\n")
    print(f"Wrote {output}")


if __name__ == "__main__":
    main()
