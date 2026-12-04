## Owner confirmation on image permissions (5 December 2026)
The portfolio owner states that they have permission to use all images currently included in this project. This is an owner-provided confirmation and has not been independently audited in this workspace. Keep the corresponding permission/consent evidence with the submission archive. Existing source URLs, creator/publisher references and attribution notes below are retained for provenance; permission confirmation does not make the portfolio owner the copyright holder.

# Asset Sources and Rights Review

## Owner-supplied / generated local files

| File | Source | Notes |
|---|---|---|
| `assets/images/portrait-mass-effect.webp` | AI-generated using a photograph supplied by portfolio owner | Display only in Mass Effect theme. Owner to review likeness and approve publication. |
| `assets/images/portrait-gta-vice-city.webp` | AI-generated using a photograph supplied by portfolio owner | Display only in GTA VI theme. |
| `assets/images/portrait-official-007.webp` | AI-generated using a photograph supplied by portfolio owner | Display only in Official / 007 theme. |
| `assets/images/smart-city-hackathon-team.webp` | Group photograph supplied by portfolio owner | Contains other identifiable people; the owner states permission is available for all project images. Retain evidence of permission/consent for identifiable people before public deployment. |

## Education images

- NIS Kyzylorda: official image URL `https://schools.nis.edu.kz/storage/news/01M1P2JTHYJCBEH15NJF4QM60C.webp`; article `https://schools.nis.edu.kz/en/school/nzm-qyzylorda/news/2433`. The current site uses the different NIS photo requested by the owner. Owner states permission is available for all project images; retain the permission record and source credit. The image is remote and needs an internet connection.
- KBTU: `https://upload.wikimedia.org/wikipedia/commons/b/b8/Kazakh-British_Technical_University%2C_Almaty_%28P1180218%29.jpg`.
- School №264: `https://knadmin.beoblood.kz/uploads/264_fe81c74806.jpg`.
- School №33: `https://avatars.mds.yandex.net/get-altay/11393517/2a0000018da1187600a54b7de0bf49d8b17b/XXL_height`.

## Media artwork (external hotlinks)

Individual game, anime, film, series and book pages use external artwork URLs copied from the associated collection pages and recorded in `docs/content_manifest.json` (field `image`). The original publisher / distributor / rights holder retains copyright. A public URL is not a licence. The owner states permission is available for all project images. Retain evidence for each item and preserve source attribution; the source list below is provenance, not an independent legal opinion.

## Music

Playlist IDs were supplied by the portfolio owner and are used through Spotify's official embed API. Spotify branding and playback remain subject to Spotify's terms and regional availability.

## Individual media art source URLs

These URLs are retained as historical source/provenance references. The current Anime and Movies & TV poster cards use the original local SVG artwork listed below rather than depending on these remote poster hosts. Other collection artwork may still use external sources; a public URL is not a licence, so rights must be checked before deployment.

| Collection item | External image URL |
|---|---|
| Need for Speed: Most Wanted | https://i.pinimg.com/originals/9c/73/06/9c73062c409be31b1483086f76ba7152.jpg |
| Mass Effect | https://images.rpgsite.net/image/da49c9a1/95328/original/masseffect-le-key-art-1x1.jpg |
| Resident Evil | https://cdn.mos.cms.futurecdn.net/cmP8kbc4BCpGQLp93K8ZMP.jpg |
| Your Name | https://areajugones.sport.es/wp-content/uploads/2023/02/your-name-417x588.jpg |
| I Want to Eat Your Pancreas | https://i.pinimg.com/originals/1a/82/e1/1a82e13747ed52a173d894f55465fca5.jpg |
| Attack on Titan | https://www.yourdecoration.at/cdn/shop/files/gbeye-fp3463-attack-on-titan-key-art-poster-61x91-5cm_40cd6ffc-9c1d-4f93-a741-da469d5e011b.jpg?v=1767619903 |
| Your Lie in April | https://www.anime-planet.com/images/anime/covers/your-lie-in-april-7119.jpg |
| Interstellar | https://cdn.ome.lt/legacy/images/galerias/Interstellar/Interstellar-Poster-18Set2014-1.jpg |
| Arrival | https://www.impawards.com/2016/posters/arrival_ver12_xxlg.jpg |
| Harry Potter (Films) | https://artofthemovies.co.uk/cdn/shop/products/harry_potter_and_the_sorcerers_stone_ver5_xlg.jpg?v=1641232842&width=900 |
| Game of Thrones | https://web.static.nowtv.com/images/NOWTV_2026/Design_Assets/Ents%20%26%20Max/Bespoke%20pages/SEO%20Poster/GameOfThrones_poster.jpg?downsize=3840%3A%2A&output-format=webp&output-quality=75 |
| A Knight of the Seven Kingdoms | https://images.cybersport.ru/images/as-is/plain/47/47a5f851-a2b8-4966-a6ac-260f6582da55.jpg |
| Better Call Saul | https://www.impawards.com/tv/posters/better_call_saul_ver5_xlg.jpg |
| The Master and Margarita | https://arundelbooks.cdn.bibliopolis.com/pictures/646470.jpg?auto=webp&v=1744335241 |
| Fire & Blood | https://ak-asset.jarir.com/akeneo-prod/asset/m1images/5/3/537861.jpg |
| Harry Potter (Books) | https://media.app.artisio.co/media/104cbde6-0d38-43cb-9e0f-bb721ef57bcf/inventory/e7e3861d-916e-489a-b7be-c2c4483f7bd4/50018c9f-747b-4f6c-9ef4-b0bd2a339e76/0001_tqqCCS_original.jpg |


## Music artist profile photographs (added)

Artist portraits on the Music collection and artist detail pages are loaded at runtime from the public Deezer artist search endpoint (`https://api.deezer.com/search/artist`). The pages use the matching artist profile image returned by Deezer, include a source label/link on detail pages, and retain themed artwork if the lookup fails. The browser request uses the endpoint’s JSONP output because the public API does not provide CORS headers for ordinary `fetch`. The owner states permission is available for all project images; keep evidence for artist imagery and continue to follow Deezer platform/API terms.


## Locally authored poster fallback artwork (December 2026)

To avoid fragile third-party hotlinks and empty poster gradients, the following title-card backgrounds are original vector illustrations created for this portfolio. They are visual interpretations, not official film, anime or television key art:

- `assets/images/posters/i-want-to-eat-your-pancreas.svg`
- `assets/images/posters/attack-on-titan.svg`
- `assets/images/posters/your-lie-in-april.svg`
- `assets/images/posters/cyberpunk-edgerunners.svg`
- `assets/images/posters/interstellar.svg`
- `assets/images/posters/arrival.svg`
- `assets/images/posters/game-of-thrones.svg`
- `assets/images/posters/a-knight-of-the-seven-kingdoms.svg`
- `assets/images/posters/better-call-saul.svg`
- `assets/images/posters/your-name.svg`
- `assets/images/posters/harry-potter.svg`

These assets are self-hosted and authored as abstract, typographic poster backgrounds. They are not presented as official promotional artwork.


**Current card mapping (4 December 2026):** all five Anime cards and all six Movies & TV cards point to the local SVG artwork above. The corresponding old remote URLs in the provenance table are not used by those card images.


## Current project asset and permission status — 5 December 2026
The portfolio owner has explicitly confirmed permission to use all images in the project. This remains an owner attestation rather than an independent rights audit. Retain the actual permission/consent evidence, especially for identifiable people in the hackathon group photo, and keep original creator/publisher/source attribution. Anime and Movies & TV collection cards use local original SVG title-card illustrations; they are not official promotional posters. Other third-party artwork and school/artist image requests may still rely on external sources or APIs, so verify availability, terms and attributions before deployment. See `docs/CONTENT_PRIVACY_ASSET_REGISTER.md` for the privacy and risk register.
