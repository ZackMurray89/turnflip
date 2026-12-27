# Game Artwork Conventions

## Purpose

TurnFlip maintains a consistent visual identity across its game discovery experience while keeping platform artwork independent from game engines and reusable gameplay interfaces.

## Visual Direction

- Minimalist geometric illustrations.
- Recognizable game-specific symbols and pieces.
- Dark backgrounds with individual game accent colors.
- Consistent composition and aspect ratios.
- No unnecessary embedded text.
- Original artwork wherever practical.

## Supported Formats

- SVG: Preferred for geometric illustrations, icons, and scalable game artwork.
- WebP: Preferred for detailed raster artwork and promotional banners.
- PNG: Reserved for assets requiring lossless raster quality or specific compatibility.

## Artwork Dimensions

| Asset     | Aspect Ratio | Reference Dimensions |
| --------- | ------------ | -------------------- |
| Thumbnail | 16:9         | 640 × 360            |
| Banner    | 3:1          | 1440 × 480           |
| Icon      | 1:1          | 256 × 256            |

SVG reference dimensions define the preferred viewBox coordinate system.

## Performance Budgets

| Asset          | Target | Recommended Maximum |
| -------------- | ------ | ------------------- |
| SVG thumbnail  | 15 KB  | 50 KB               |
| WebP thumbnail | 50 KB  | 100 KB              |
| WebP banner    | 150 KB | 250 KB              |
| SVG icon       | 5 KB   | 15 KB               |

These budgets are guidelines rather than enforced build requirements.

## Asset Organization

Platform game artwork is stored under:

`apps/web/public/games/{gameId}/`

Directory names must match registered game identifiers.

Standard filenames include:

- `thumbnail.svg`
- `banner.webp`
- `icon.svg`
- `social.webp`

Only assets currently required by the application should be created.

## Architectural Boundaries

- The game registry must remain independent of artwork paths and rendering frameworks.
- Platform artwork is resolved through the web application's typed artwork configuration.
- Pure game engines must not depend on visual assets.
- Reusable gameplay assets must remain separable from platform promotional artwork.
- Commercial embedding must not require unrelated platform assets.

## Accessibility

Decorative artwork displayed alongside visible game names should use empty alternative text.

Meaningful standalone images must provide appropriate alternative text.

Artwork must not be the sole means of communicating essential information.

## Licensing and Provenance

TurnFlip prioritizes original artwork and assets with verified commercial usage and redistribution rights.

Third-party assets must be reviewed before inclusion. Applicable attribution requirements, license terms, source information, and redistribution restrictions must be documented.

AI-assisted assets must have their provenance recorded. Exclusive copyright ownership must not be assumed.

Assets intended for commercial embedding or independent distribution require additional licensing review.

## Initial Artwork

The initial Solitaire, Chess, Checkers, Blackjack, and Texas Hold'em thumbnails are custom geometric SVG illustrations created with AI assistance for TurnFlip.

They contain no intentionally incorporated third-party artwork, external fonts, or external image dependencies.

## SVG Security

SVG assets should be self-contained and reviewed before inclusion.

Avoid embedded scripts, event handlers, external resource references, and unnecessary foreignObject elements.

## Future Considerations

- Game-specific visual themes.
- Alternative promotional artwork.
- Independent gameplay asset distribution.
- White-label artwork customization.
- Commercial embedding asset manifests.
- Automated asset validation and optimization.

These capabilities should be introduced when required rather than implemented prematurely.
