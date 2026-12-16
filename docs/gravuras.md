# Imagens de O Piedade

A ferramenta integrada de geração de imagens do ChatGPT foi usada na edição da camisa, na gravura de capa e na ilustração da máquina de escrever. O site carrega cópias locais em WebP. O carimbo de Goiânia e o papel texturizado foram feitos em SVG.

## Retrato

A [gravura da capa](../public/album/gravura-frontal.webp) partiu do [retrato de frente](../public/album/marcos.webp). A primeira edição trocou apenas a camiseta por uma camisa de gola. Em seguida, a foto com a camisa branca recebeu o tratamento de gravura da primeira capa do jornal.

O acabamento combinou a luz e as sombras da foto original com as linhas da gravura, alinhadas aos olhos, ao nariz, à boca e ao queixo. O fundo branco se mistura ao papel da página com a propriedade CSS `mix-blend-mode: multiply`.

### Prompt da edição

Use case: identity-preserve. The only input is the exact source photo to edit. Local clothing replacement in the bottom third only. Replace only the white crew neck T-shirt with a simple, well-fitting, clean solid white cotton dress shirt with a classic folded point collar, neat natural fit, the first button left open. Preserve the shoulder positions, realistic warm light from camera right and cool blue rim light on the left, subtle natural folds. No other garments. No logo, jewelry, hat, tie, suspenders, jacket, accessories or text.
Return this same square color photograph. Treat all of the source outside the shirt as locked original pixels. Keep his entire original face, head, ears, hair, hairline, smile, teeth, skin texture, facial hair, neck, position and expression completely untouched. Preserve the precise original blue background and its lighting throughout, exact original frontal pose, framing, scale, and crop. No retouching, no illustration, no filter, no lighting or color changes, do not reimagine any part of this photo. The only change is the shirt.

### Prompt da gravura de capa

Use case: style-transfer. Convert the FIRST image itself into a highly faithful black ink copper engraving for a circa 1905 illustrated newspaper. FIRST IMAGE (front-facing man in a white shirt on blue) is the ONLY SUBJECT and sole source for face, hair, pose, dress, expression, identity, and lighting. SECOND IMAGE is a printmaking technique and edge treatment sample ONLY. Ignore the person, clothing, accessories and pose of that sample entirely.

Make an exact traced rendering of the first photo. Keep the man perfectly face-on and centered, same actual smile, eye contact and complete head of short tight curls. Preserve his original facial proportions and all natural asymmetries exactly as photographed: hairline, brows, eye size and eyelids, nose wings, real lips, actual tooth shapes, fine moustache, very small patch below lower lip, small goatee on the chin, jaw and both ears. No stylizing or inventing facial details. Maintain natural dark skin tone through rich ink hatching, with the right side of the image lit as photographed. Preserve his age, features and expression. Keep his head BARE, only the plain open-collar white dress shirt in image 1. Absolutely no hat, no suspenders, no other garments or accessories. Do NOT rotate head or body. Do NOT beautify, change age, enlarge eyes or whiten smile.

Final composition: square, head centered, hair about 3 percent from the top, chin at about 62 percent down, retain head scale and shift photo up to reveal a little more shirt-front. Match the SECOND sample's finely etched vignette composition: detailed curving tapered black burin strokes following natural form, delicate visible cross-hatching and stipple, brilliant highlights and velvety blacks. Replace the blue background completely with a feathered oval field of diagonal hatchmarks behind shoulders and head dissipating organically into PURE WHITE at edges. The bottom of shirt and shoulders dissolve gracefully in irregular broken hatch strokes into pure white too. No hard edges anywhere, no rectangle, no oval outline or frame. Thin white air at all four outermost edges. No text, labels, ornaments, signatures or objects, no sepia, blue, parchment or paper texture. A single archival finely engraved illustration ink on bright white.

## Máquina de escrever

A [máquina de escrever](../public/album/maquina.webp) foi gerada a partir da descrição abaixo.

### Prompt

Create a single beautiful antique typewriter illustration, a tiny highly legible vignette to be printed as a 1905 Brazilian newspaper masthead ornament. One classic black early 1900s manual typewriter with a BLANK short white paper sheet extending out, large side knobs and round keycaps. Beautifully detailed copperplate woodcut black ink engraving of a vintage Underwood typewriter in three quarter view, viewed slightly from above, spacebar and keyboard facing toward the viewer and slightly to the viewer's RIGHT. Classic hand carved scratchboard linework and bold solid blacks with delicate details etched out in white, strong chiaroscuro. A few fine hatched ground lines as shadow, no scene. Very dark and sharp print on solid PURE WHITE background. Horizontal 3:2 composition. Machine fills 92% of frame with a clean narrow white border. No words or letters, no logos or brands, no frame and no other objects. This is for a very small 100px adornment, prioritize high contrast clear shapes, beautiful strong typewriter silhouette, confident thick detailed strokes, legible even at tiny sizes.
