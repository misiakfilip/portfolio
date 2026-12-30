---
# SZABLON WPISU (Markdown). Skopiuj do src/content/blog/pl/<slug>.md, gdzie <slug> to nazwa z małych liter
# ASCII i myślników (bez polskich znaków), najwyżej 5–6 słów. Instrukcja: skill write-blog-post.
# Pliki zaczynające się od „_” to szablony: nigdy nie trafiają do builda, RSS ani mapy strony.
title: 'Tytuł wpisu do 70 znaków, z główną frazą'
description: 'Konkretne streszczenie do 160 znaków: o czym jest wpis i co czytelnik z niego wyniesie.'
lang: pl
pubDate: 2026-12-30
# updatedDate: 2027-01-05   # tylko przy istotnej zmianie treści
draft: true
# Slugi z src/data/blog.ts: web, mobile, gamedev, guide
tags: ['guide']
# Zdjęcie główne: tylko prawdziwe zdjęcie lub zrzut ekranu (bez stocków i grafik AI), plik obok wpisu
# lub w src/assets/blog/. heroAlt jest wymagany, gdy jest heroImage (build się nie uda bez niego).
# heroImage: '../../../assets/blog/nazwa-zdjecia.jpg'
# heroAlt: 'Co dokładnie widać na zdjęciu, po polsku'
# seoTitle: 'Inny tytuł w wynikach wyszukiwania (do 70 znaków)'
# seoDescription: 'Inny opis w wynikach wyszukiwania (do 160 znaków)'
# canonical: 'https://example.com/oryginal/'   # tylko dla wpisu opublikowanego wcześniej gdzie indziej
# translationKey: 'klucz-wspolny-z-wersja-en'   # ten sam w pliku PL i EN
noindex: false
---

<!--
  Tytuł (H1) pochodzi z frontmattera. Treść zaczyna się od H2; zachowaj kolejność H2 → H3.
  Typografia: polskie cudzysłowy „…”, półpauza – w zakresach (8–16), bez wykrzykników.
  Po jednoliterowych słowach (a, i, o, u, w, z) i między liczbą a jednostką wpisz &nbsp; (np. w&nbsp;Unity, 5&nbsp;dni).
  Linki wewnętrzne zaczynają się od /portfolio/ (base strony); bez tego `npm run test:dist` zgłosi błąd.
-->

Pierwszy akapit: odpowiedz od razu na pytanie z tytułu i użyj głównej frazy. Dwa–trzy zdania, konkretnie.

## Pierwsza sekcja z główną frazą

Akapit z konkretami: kroki, liczby, wersje narzędzi. Bez ogólników i bez wymyślonych faktów czy statystyk.

### Podsekcja

- Punkt listy: jedna myśl na punkt.
- Drugi punkt.

1. Krok pierwszy.
2. Krok drugi.

## Porównanie w tabeli

| Wariant | Kiedy wybrać | Czas |
|---|---|---|
| Wariant A | Opis | 1–2&nbsp;dni |
| Wariant B | Opis | 3–5&nbsp;dni |

## Zdjęcie w treści

<!--
  Zdjęcie przez astro:assets (optymalizacja przy buildzie). Alt opisuje, co widać, po polsku:
  ![Ekran menu gry na telefonie](../../../assets/blog/nazwa-zdjecia.jpg)
-->

> Cytat lub ważna uwaga, gdy naprawdę jest potrzebna.

Kod lub polecenie, jeśli wpis tego wymaga:

```powershell
npm run build
```

## Podsumowanie

Jedno zdanie podsumowania. Link wewnętrzny do [projektu](/portfolio/projects/skarbnik/) lub do [kontaktu](/portfolio/#contact).

<!--
  Przed publikacją:
  - title ≤ 70 znaków, description ≤ 160 znaków, oba konkretne;
  - każde zdjęcie ma sensowny alt;
  - draft: false dopiero po akceptacji; potem npm run build i sprawdzenie /blog/, /rss.xml i mapy strony.
-->
