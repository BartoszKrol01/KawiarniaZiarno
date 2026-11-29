# ☕ Kawiarnia Ziarno

Prosta aplikacja webowa fikcyjnej kawiarni, w której można **zarezerwować stolik** i **zamówić kawę na wynos**.

> Projekt powstał na studia: przedmiot **TIN**, PJATK (semestr 7), ćwiczenie 4 („Zadania backend”).
> Kawiarnia, dane i regulamin są fikcyjne.

## Zakres projektu

| Wymaganie | Realizacja |
|---|---|
| **a)** pliki statyczne | style CSS, logo i grafiki serwowane przez `express.static` z folderu `public/` |
| **b)** formularz → wyświetlenie danych | formularz **rezerwacji stolika**; po zapisie gość trafia na listę „Twoje rezerwacje” ze wszystkimi danymi |
| **c)** walidacja po stronie serwera | sprawdzanie każdego pola rezerwacji (imię z polskimi znakami, telefon, termin – data i godzina razem, liczba osób, uwagi); przy błędzie formularz wraca z komunikatami przy polach i zachowanymi wartościami (status 400) |
| **d)** drugi formularz → operacja na danych | **zamówienie na wynos** na osobnej podstronie; serwer wylicza cenę (napój × rozmiar, dodatki, ilość), rabat poranny i rabat z kodu, a wynik pokazuje na paragonie |
| **e)** middleware Express | własny middleware **logujący żądania** (metoda, adres, dane formularza, status, czas) do konsoli i do pliku `logs/requests.log` |

Dodatkowo:
- zapis rezerwacji i zamówień w plikach JSON (`data/`) – symulacja bazy danych,
- wzorzec **POST → Redirect → GET** – odświeżenie strony nie tworzy duplikatów,
- własne strony błędów **404** i **500**,
- wspólny układ stron (nagłówek z nawigacją, stopka) w szablonach częściowych EJS,
- strona główna z godzinami otwarcia i regulamin.

## Technologie

- **Node.js** (moduły ES, wbudowane API `Temporal` do dat i godzin)
- **Express 5** – serwer HTTP, routing, middleware
- **EJS** – szablony widoków i partiale
- **HTML5 + CSS3** – zmienne CSS, flexbox, nazewnictwo klas BEM
- **JSON w plikach** (`node:fs/promises`) – przechowywanie danych
- **Git + GitHub**, **YouTrack** – kontrola wersji i zadania, **PlantUML** – diagram WBS

## Uruchomienie

Wymagany **Node.js 26 lub nowszy** (aplikacja korzysta z `Temporal`, dostępnego bez flag od tej wersji).

```bash
npm install
npm start          # zwykłe uruchomienie
npm run dev        # tryb developerski – restart po zmianie plików
```

Aplikacja działa pod adresem <http://localhost:3000>.

## Struktura projektu

```
config/         dane konfiguracyjne: menu i cennik, godziny otwarcia, miejsca, linki
routes/         trasy Express (warstwa HTTP)
services/       logika biznesowa: walidacja, wyliczanie ceny i rabatów
repositories/   zapis i odczyt danych z plików JSON
logger/         middleware logujący żądania
errors/         własny typ błędu i obsługa błędów (404, 500)
utils/          formatowanie kwot i liczby osób
views/          szablony EJS (partials/ – części wspólne)
public/         pliki statyczne: CSS, obrazy
spec/           diagram WBS i makiety ekranów (spec/ui)
data/, logs/    tworzone automatycznie, nie trafiają do repozytorium
```

## Źródła

- Zdjęcie wnętrza: <https://domartstyl.com/blog/jak-urzadzic-kawiarnie-ktora-podbije-instagram/?srsltid=AYCX9vL2yFYRazBs-6lsa7KBLLsTWY_XxETq8W64hHywboLqVFi2usgO>
