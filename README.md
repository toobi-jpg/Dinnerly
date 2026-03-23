# Slutprojekt F25 Apputv | Dinnerly

Dinnerly är en recept-app byggd med React Native, Expo och TypeScript. Appen låter användare söka efter recept baserat på en huvudingrediens och se detaljerade instruktioner för hur man tillagar rätten.

Data hämtas från [TheMealDB API](https://www.themealdb.com/api.php).

## Kravuppfyllnad

### App och funktionalitet

- **Navigation**: Expo Router används för tre unika skärmar:
  - `Home` (`/`) - Sök efter ingrediens och se senast sökta ingredienser.
  - `Search Results` (`/search/[ingredient]`) - Visar en lista på recept baserat på vald ingrediens.
  - `Recipe Detail` (`/recipe/[id]`) - Visar detaljer såsom bild, kategori och instruktioner för ett valt recept.
- **Externt API**: Data hämtas från TheMealDB. Följande unika endpoints används:
  - `Filter by main ingredient` (`/filter.php?i=...`)
  - `Lookup full meal details by id` (`/lookup.php?i=...`)
- **Laddnings- och Feltillstånd**: En laddnings-spinner visas (`LoadingView`) medan datan hämtas och tydliga felmeddelanden (`ErrorView`) hanterar eventuella HTTP-fel eller om API:t inte hittar något.
- **Struktur**: Koden är tydligt uppdelad i `app` (routar), `components` (återanvändbara UI-delar), `hooks` (API-logik) och `types` (TypeScript-definitioner). Appen använder styling via NativeWind/Tailwind.

### React

- **DRY och Komponenter**: Återkommande UI, t.ex. receptkort (`MealCard`), laddningsvys (`LoadingView`) och felhantering (`ErrorView`) är utbrutna till egna komponenter.
- **State och Effekter**: `useState` används lokalt för sökning/historik och i custom hooks för data fetching. `useEffect` hanterar anrop enbart när beroenden (t.ex. `id` eller `ingredient`) uppdateras.
- **Prestanda**: Sök- och filtreringslogik är skriven för att undvika onödiga fetch-anrop. Sökord sparas i listan så man slipper hämta om i onödan.

### TypeScript

- Appen är fullt typad. Prop-typer deklareras med `interface` i komponenterna.
- Resultat-typer från API definieras noggrant i `types/index.ts` (t.ex. `MealDetail`, `MealPreviewResponse`).
- Projektet saknar helt `any` och tsconfig följer samtliga specificerade "strict"-krav enligt uppgiften. Manuella TypeScript-fel ignoreras inte (inga `// @ts-ignore`).
