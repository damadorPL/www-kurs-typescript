# www-kurs-typescript

Repozytorium towarzyszące do kursu **[TypeScript w praktyce - kompletny kurs od podstaw](https://radzikow.ski/kursy/typescript/)** na blogu [radzikow.ski](https://radzikow.ski/).

Zawiera pliki startowe ćwiczeń (`exercises/`), rozwiązania wzorcowe (`solutions/`) oraz automatyczne testy (`tests/`) przygotowane pod **TypeScript 7.1.2**, **Node.js 26 LTS**, **Zod 4.6.7**, **Vitest 5.1.2** oraz **Hono 5.0.3**.

## Linki do kursu

- **Strona główna kursu:** [https://radzikow.ski/kursy/typescript/](https://radzikow.ski/kursy/typescript/)
- **Glosariusz pojęć (44 hasła):** [https://radzikow.ski/kursy/typescript/glosariusz](https://radzikow.ski/kursy/typescript/glosariusz)

## Wymagania

- Node.js `>= 26.0.0` (natywne usuwanie typów w plikach `.ts` oraz wbudowany moduł testowy `node:test`)
- `npm`

## Instalacja i uruchamianie

```bash
npm install
npm run typecheck       # TypeScript 7.1.2 (tsc --noEmit)
npm test                # weryfikacja wzorcowych rozwiązań z solutions/
npm run test:exercises  # weryfikacja Twoich rozwiązań z exercises/
npm run test:vitest     # testy typów (*.test-d.ts) w Vitest 5
npm run check           # typecheck + solutions + testy typów
```

## Mapa modułów i rozdziałów kursu

| Katalog / plik | Temat ćwiczeń | Powiązane rozdziały |
| --- | --- | --- |
| `01-basics-functions-objects` | Funkcje, domyślny parametr `prefix` (`'INFO'`), pusty `''`, przeciążenia, `satisfies Record<Plan, number>` | [R01](https://radzikow.ski/kursy/typescript/czym-jest-typescript), [R02](https://radzikow.ski/kursy/typescript/instalacja-typescript-i-pierwszy-plik), [R03](https://radzikow.ski/kursy/typescript/typy-podstawowe-i-inferencja-typow), [R04](https://radzikow.ski/kursy/typescript/funkcje-w-typescript), [R05](https://radzikow.ski/kursy/typescript/obiekty-aliasy-typow-i-interfejsy) |
| `02-unions-narrowing-result` | Zawężanie typów, predykaty `is`, `assertDefined`, `Result<T, E>`, `assertNever` | [R06](https://radzikow.ski/kursy/typescript/typy-unijne-typy-literalow-i-zawezanie), [R07](https://radzikow.ski/kursy/typescript/typy-specjalne-any-unknown-never), [R08](https://radzikow.ski/kursy/typescript/zawezanie-typow-i-unie-dyskryminowane-w-praktyce) |
| `03-generics-utilities` | `first<T>`, `NoInfer<T>`, `Map.getOrInsert()`, `Object.groupBy()` | [R09](https://radzikow.ski/kursy/typescript/typy-generyczne-bez-bolu-glowy), [R10](https://radzikow.ski/kursy/typescript/typy-uzytkowe-i-transformacje-typow) |
| `04-classes-modules-async` | Klasa z `#private`, `Promise.allSettled()`, `Error.isError()` | [R11](https://radzikow.ski/kursy/typescript/klasy-moduly-i-pliki-deklaracji), [R12](https://radzikow.ski/kursy/typescript/asynchroniczny-typescript-i-obsluga-bledow) |
| `05-zod4-boundaries` | Walidacja JSON i `process.env` w Zod 4.6.7 | [R14](https://radzikow.ski/kursy/typescript/walidacja-w-czasie-wykonania-z-zod) |
| `06-migration-and-errors` | Interop `.js` (`// @ts-check` + JSDoc) i `noUncheckedIndexedAccess` | [R16](https://radzikow.ski/kursy/typescript/najczestsze-bledy-poczatkujacych-w-typescript), [R17](https://radzikow.ski/kursy/typescript/czytanie-i-naprawianie-bledow-kompilatora), [R18](https://radzikow.ski/kursy/typescript/migracja-projektu-javascript-do-typescript) |
| `07-type-level-patterns` | Typy markowane (`unique symbol`), typy literałów szablonu, dystrybucja | [R20](https://radzikow.ski/kursy/typescript/praktyczne-wzorce-poziomu-typow) |
| `08-using-resources` | `using`, `DisposableStack`, LIFO i przejęcie `AbortController` (`adopt`) | [R23](https://radzikow.ski/kursy/typescript/jawne-zarzadzanie-zasobami-using-i-await-using) |
| `09-ts71-modular-api` | Natywne modułowe API TypeScript 7.1 (`typescript/sync`, `typescript/fs`) | [R24](https://radzikow.ski/kursy/typescript/typescript-7-1-content-mappers-i-modulowe-api) |
| `10-hono-api` | Backend HTTP w Hono 5.0.3, `zValidator` i klient RPC | [R25](https://radzikow.ski/kursy/typescript/typowanie-backendu-http-hono-i-kontrakty-api) |
| `11-ai-mcp-structured` | `z.toJSONSchema()`, walidacja wywołań narzędzi i `AgentState` (wariant z polem `phase`) | [R26](https://radzikow.ski/kursy/typescript/typowanie-agentow-ai-mcp-i-odpowiedzi-llm) |
| `12-capstone-10-tasks` | Zestaw 10 zadań końcowych (`countBy`, `STATUS_BADGES`, `loadAccount`, `toPublic`) | [R27](https://radzikow.ski/kursy/typescript/cwiczenia-praktyczne-z-rozwiazaniami) |
| `tests/type-tests.test-d.ts` | Testy typów (`expectTypeOf`, `toExtend`) w Vitest 5 | [R22](https://radzikow.ski/kursy/typescript/testowanie-w-typescript-node-test-i-vitest) |
| `tsconfig.json` | Konfiguracja projektu (`target: "es2026"`, `strict`, `noUncheckedIndexedAccess`, `erasableSyntaxOnly`) | [R13](https://radzikow.ski/kursy/typescript/konfiguracja-tsconfig-json) |

Rozdziały o przeglądarce i React 19 ([R15](https://radzikow.ski/kursy/typescript/typowanie-dom-w-przegladarce-i-react)), publikacji bibliotek z `tsdown` ([R19](https://radzikow.ski/kursy/typescript/budowanie-i-publikowanie-biblioteki-typescript)) oraz monorepo ([R21](https://radzikow.ski/kursy/typescript/produkcyjny-tsconfig-monorepo-i-wydajnosc)) opisują osobne projekty narzędziowe bez dodatkowych zależności w tym repozytorium.

## Jak pracować z zadaniami

1. Otwórz plik startowy w `exercises/<module>/index.ts` (w module 06 także `legacy-math.js`) i uzupełnij implementację oznaczoną komentarzem `TODO`.
2. Uruchom `npm run typecheck` oraz `npm run test:exercises` (na starcie testy celowo zgłaszają `TODO: implement ...`, a po Twojej implementacji powinny przejść na zielono).
3. Komenda `npm test` sprawdza wzorcowe rozwiązania w `solutions/`, a `npm run test:vitest` uruchamia testy typów (`*.test-d.ts`).
4. Jeśli utkniesz, porównaj swoje rozwiązanie z wzorcem w `solutions/<module>/index.ts`.
5. Do szybkiego sprawdzania składni zaglądaj do [ściągawki TypeScript (Rozdział 28)](https://radzikow.ski/kursy/typescript/sciagawka-skladni-typescript).

## Szablon CI

Szablon workflow GitHub Actions znajdziesz w [docs/ci.yml.example](./docs/ci.yml.example). Aby aktywować automatyczne uruchamianie testów po każdym wysłaniu zmian, skopiuj go do `.github/workflows/ci.yml`.

## Pytania i uwagi

Zauważyłeś błąd w ćwiczeniu, niejasny opis albo masz pomysł na kolejne zadanie? Pisz śmiało:

- załóż [Issue w tym repozytorium](https://github.com/damadorPL/www-kurs-typescript/issues) (albo podeślij Pull Request),
- albo odezwij się bezpośrednio przez [formularz kontaktowy na radzikow.ski](https://radzikow.ski/kontakt) lub na [LinkedIn](https://www.linkedin.com/in/krzysztofr/).

## Autor i współpraca

Cześć, jestem **Krzysztof Radzikowski** i prowadzę [radzikow.ski](https://radzikow.ski/).

Na co dzień pomagam zespołom i firmom w:
- budowaniu i rozwijaniu projektów w TypeScript / Node.js, PHP oraz WordPress / WooCommerce,
- automatyzacji codziennych procesów, integracjach API i praktycznych wdrożeniach AI (serwery MCP, RAG, narzędzia dla developerów),
- technicznym SEO i poukładaniu analityki (GA4, GSC).

Jeśli szukasz wsparcia przy projekcie, audytu albo chcesz pogadać o współpracy B2B - odezwij się przez [formularz kontaktowy na radzikow.ski](https://radzikow.ski/kontakt) lub na [LinkedIn](https://www.linkedin.com/in/krzysztofr/).
