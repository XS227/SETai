# Treatment image collection — 28 November 2026

18 individually generated illustrations replace the former cropped artwork. All source images were generated through Higgsfield / GPT Image 2.6 at 2560 x 3200 pixels and visually reviewed. The images share a midnight navy background, warm-neutral skin lighting and ivory clinical details. Fictional adult models and clinical concept still lifes illustrate the treatments; these are not patient before/after photographs or documented results.

## Integration

- assets/treatments/s-<service>-600.webp is used in the decorative services hero.
- Each treatment card selects 600, 1200 or 2400px long-edge WebP via srcset; actual widths are 480, 960 and 1920px.
- data-detail-image selects the 2400px version for the treatment drawer.
- Four category banners and the homepage service hover previews use the corresponding new images.
- No typography or treatment name is baked into the artwork. All 18 identifiers match the existing service card IDs. The existing treatment text and the illustration disclaimer remain.
- The original 4:5 files are kept as masters; they are not a montage sliced into thumbnails.

Full resolution originals and a JPG/WebP package were delivered with this collection. The website only ships responsive WebP files. The v4.js cache key is now 5.
