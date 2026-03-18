#!/usr/bin/env python3
"""
generate_maps.py — GADM shapefile → Apple Maps-style SVG for handbook pages.

Usage:
    python3 generate_maps.py \
        --regions "Kunming,Dali,Tengchong" \
        --cities '{"昆明": [102.71, 25.05, "#C4372E", 10, -10]}' \
        --output src/assets/maps/overview.svg

    python3 generate_maps.py \
        --shapefile $DATASETS_DIR/boundaries/gadm/JPN/gadm41_JPN_1.shp \
        --name-field NAME_1 \
        --regions "Tokyo,Osaka" \
        --cities '{"東京": [139.69, 35.68, "#2563EB", 10, -10]}' \
        --output /tmp/japan.svg

Requires: geopandas (pip install geopandas)
"""

import argparse
import json
import os
from pathlib import Path

DEFAULT_SHAPEFILE = os.path.expanduser(
    os.environ.get("DATASETS_DIR", "./data") + "/boundaries/gadm/CHN/gadm41_CHN_2.shp"
)
DEFAULT_NAME_FIELD = "NAME_2"

# Apple Maps color palette
COLORS = {
    "land": "#EDE9E0",
    "land_alt": "#F5F0E8",
    "water": "#A8C8E8",
    "border": "#C0B8AC",
    "route": "#D4A847",
    "label": "#2B3A67",
}


def generate_svg(
    region_names: list[str],
    cities_dict: dict[str, tuple],
    output_path: str,
    shapefile: str = DEFAULT_SHAPEFILE,
    name_field: str = DEFAULT_NAME_FIELD,
    W: int = 560,
    H: int = 500,
    padding: float = 0.3,
    show_route: bool = True,
) -> str:
    """Generate an Apple Maps-style SVG from a GADM shapefile."""
    try:
        import geopandas as gpd
    except ImportError:
        raise ImportError("geopandas required: pip install geopandas")

    shapefile = os.path.expanduser(shapefile)
    gdf = gpd.read_file(shapefile).to_crs("EPSG:4326")
    subset = gdf[gdf[name_field].isin(region_names)]

    if subset.empty:
        available = sorted(gdf[name_field].unique()[:20])
        raise ValueError(
            f"No regions matching {region_names} in field '{name_field}'. "
            f"Available (first 20): {available}"
        )

    bounds = subset.total_bounds
    minx, miny = bounds[0] - padding, bounds[1] - padding
    maxx, maxy = bounds[2] + padding, bounds[3] + padding

    def to_svg(lon: float, lat: float) -> tuple[float, float]:
        x = (lon - minx) / (maxx - minx) * W
        y = H - (lat - miny) / (maxy - miny) * H
        return x, y

    paths: list[str] = []
    for _, row in subset.iterrows():
        geom = row.geometry
        polys = [geom] if geom.geom_type == "Polygon" else list(geom.geoms)
        for poly in polys:
            coords = list(poly.exterior.coords)
            pts = [to_svg(c[0], c[1]) for c in coords]
            d = "M" + " L".join(f"{p[0]:.1f},{p[1]:.1f}" for p in pts) + "Z"
            paths.append(
                f'  <path d="{d}" fill="{COLORS["land"]}" '
                f'stroke="{COLORS["border"]}" stroke-width="0.8"/>'
            )

    markers: list[str] = []
    route_pts: list[tuple[float, float]] = []

    for name, city_data in cities_dict.items():
        lon, lat, color, ox, oy = city_data
        x, y = to_svg(lon, lat)
        route_pts.append((x, y))
        markers.append(
            f'  <circle cx="{x:.0f}" cy="{y:.0f}" r="7" '
            f'fill="{color}" stroke="white" stroke-width="2.5"/>'
        )
        markers.append(
            f'  <text x="{x + ox:.0f}" y="{y + oy:.0f}" '
            f'font-size="12" font-weight="700" fill="{COLORS["label"]}" '
            f'font-family="Noto Sans SC,sans-serif">{name}</text>'
        )

    route_elements: list[str] = []
    if show_route and len(route_pts) > 1:
        rd = "M " + " L ".join(f"{p[0]:.0f},{p[1]:.0f}" for p in route_pts)
        route_elements.append(
            f'  <path d="{rd}" fill="none" stroke="{COLORS["route"]}" '
            f'stroke-width="2.5" stroke-dasharray="8,4"/>'
        )

    svg_parts = [
        f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">',
        f'  <rect width="{W}" height="{H}" fill="{COLORS["land_alt"]}"/>',
        *paths,
        *route_elements,
        *markers,
        "</svg>",
    ]
    svg = "\n".join(svg_parts)

    Path(output_path).parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(svg)

    print(f"Map: {output_path} ({len(paths)} polygons, {len(cities_dict)} cities)")
    return svg


def main() -> None:
    parser = argparse.ArgumentParser(description="GADM shapefile → Apple Maps SVG")
    parser.add_argument("--regions", required=True, help="Comma-separated region names")
    parser.add_argument("--cities", required=True, help="JSON: name → [lon, lat, color, dx, dy]")
    parser.add_argument("--output", default="/tmp/map.svg", help="Output SVG path")
    parser.add_argument("--shapefile", default=DEFAULT_SHAPEFILE, help="GADM .shp path")
    parser.add_argument("--name-field", default=DEFAULT_NAME_FIELD, help="Shapefile name field")
    parser.add_argument("--width", type=int, default=560, help="SVG width px")
    parser.add_argument("--height", type=int, default=500, help="SVG height px")
    parser.add_argument("--padding", type=float, default=0.3, help="Bbox padding degrees")
    parser.add_argument("--no-route", action="store_true", help="Hide route line")
    args = parser.parse_args()

    region_names = [r.strip() for r in args.regions.split(",")]
    cities_dict = {k: tuple(v) for k, v in json.loads(args.cities).items()}

    generate_svg(
        region_names=region_names,
        cities_dict=cities_dict,
        output_path=args.output,
        shapefile=args.shapefile,
        name_field=args.name_field,
        W=args.width,
        H=args.height,
        padding=args.padding,
        show_route=not args.no_route,
    )


if __name__ == "__main__":
    main()
