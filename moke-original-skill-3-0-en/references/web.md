# Offline portfolio and world showcase

Use the [template](../assets/showcase.html) and [builder](../scripts/build_page.py) for requested pages, galleries and portfolios. Python 3.9+ standard library suffices. The resulting single HTML file needs no server, network fonts, sign-in or additional MCP. This edition provides English controls and supports English and Chinese prompt tabs.

## Edit to the material

Inspect the current page and assets first. Preserve names, artwork, order, aspect ratios, custom lettering, maps, interactions and links. Add requested features locally. Organize a world by premise, rules, locations, people, gallery and story where useful. A single-asset study should focus on the asset and visible variations. Keep one question per section. Omit empty sections and carousels. A text-only page is valid. Do not invent missing works or start image generation from a page request alone.

Bind a prompt to each specific image version. Preserve original wording, distinguish translations and label newly inferred text “Suggested reconstruction” only when requested. Use [MJ guidance](midjourney.md) for new MJ prompts. Separate recorded parameters from recommendations. When changing scene or version update language, prompt, source, description and download together. Hide prompt controls where absent.

## Layout and color

Use black and red on the interface only. Background #070707, navigation #090909, body #BCB7B2, headings #F4F2EA, active markers and buttons #B62522, small accent text on black #EE4943. Use local sans-serif type with suitable fallback and monospaced numbers. Respect custom lettering. Put titles on black when artwork has insufficient clear space.

Preserve image bytes, embedded color information and aspect ratio. Avoid filters, color overlays, blend modes, reduced opacity, darkening gradients and baked-in type. Allow focal cropping only on covers and thumbnails. Use contain for labeled boards and multiview sheets. The viewer shows and saves the entire original.

Provide desktop fixed navigation, separate title area, wide artwork and a three-column gallery. On mobile use a menu, stacked hero, single-column copy, two-column gallery and touch controls. Check long titles, multilingual text and unusual ratios. Support arrows, touch and Escape. Keep prompts collapsed initially, stack them on phones and retain manual copying if clipboard access fails.

## Build

Prepare a UTF-8 manifest and copies of used images in a working project outside the distributed Skill. Run from the Skill root with actual paths. Deliver only the HTML unless source is requested.

```sh
python3 scripts/build_page.py project/page.json project/index.html
```

A working text-only example follows.

```json
{"title":"Mist Harbor","tagline":"A port navigated by sound.","overview":{"title":"The return tide","paragraphs":["The first ferry rings the bronze bell at dawn."]}}
```

For a two-style project, provide the two images under the paths shown relative to the manifest.

```json
{
  "title":"Mist Harbor",
  "english":"A FERRY ARCHIVE",
  "tagline":"Dock before the bell falls silent.",
  "overview":{"title":"Tidal law","label":"Rules","paragraphs":["In fog the bells guide boats home."],"quote":"One strike per mile.","scene":0,"rules":[{"title":"Watch","text":"Boat owners rotate night duty."}]},
  "styles":["Cel","Watercolor"],
  "scenes":[{"title":"Return","note":"First light on the bow.","versions":[
    {"file":"images/port.png","focus":37,"alt":"Ferry in fog","prompt":{"source":"Suggested prompt","en":"A hand-drawn ferry in morning fog, crisp cel shading.","zh":"清晨雾中的渡船，手绘线条和分明的赛璐璐阴影。","params":"--ar 16:9"}},
    {"file":"images/port.jpg","prompt":{"source":"Suggested prompt","en":"A small boat leaves two thin wakes in pale watercolor."}}
  ]}],
  "mapTitle":"Harbor","places":[{"title":"Old pier","text":"Last year's tide mark survives.","scene":0,"x":35,"y":48}],
  "society":{"title":"Bell keepers","label":"People","intro":"One per household.","scene":0,"stages":[{"title":"Listen","text":"Learn to hear the tide."}],"groups":[{"title":"Owners","text":"They repair boats in spring."}]},
  "galleryTitle":"Crossings","story":{"title":"First bell","paragraphs":["The wind carried the note indoors."]}
}
```

- Supply a title and content or scenes. Scene references are zero-based. With one style omit styles and give one version per scene. Otherwise match versions to styles in order. Split incomplete sets into named independent scenes instead of substituting a different version. Horizontal focus is a percentage.
- Files must be relative to and inside the manifest directory. JPEG, PNG, WebP, GIF and AVIF are embedded as-is. Large outputs are possible. To change layout, copy script and template together preserving their relative paths. Keep project-specific content out of the reusable package.
- Supply both x and y percentages only for known coordinates. Check boundaries and collisions. Incomplete coordinates fall back to a list. If a project needs terrain, draw an inline SVG from its own geography.
- Each prompt requires en or zh or both. Put shared parameters in params once. For an original with a suffix either move the complete suffix to params or retain it in the text and omit params. Use source to identify provenance. Remove sensitive or unwanted content from the input itself.

Check desktop and mobile first screens, navigation, places, hidden sections, version changes, language selection, copying and offline loading. Verify image decoding, original downloads and absence of unexpected network dependencies, local paths, credentials and template tokens. Publish only on request.
