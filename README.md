# KROSNO // Terminal Konsultacji Społecznych — Nocna Sprzedaż Alkoholu

Interaktywna wizualizacja i zaawansowany panel analityczny (dashboard) prezentujący wyniki konsultacji społecznych przeprowadzonych w Krośnie (listopad 2025 – marzec 2026) w sprawie ewentualnego zakazu nocnej sprzedaży alkoholu „na wynos” w godzinach 22:00 – 6:00.

Projekt został zbudowany w stylu estetycznym **modern sci-fi / premium cyberpunk terminal** (ciemny motyw, efekty neonowe, szklane panele z rozmyciem).

---

## 🚀 Główne Funkcje

1. **Efekty Wizualne (Ambient Mouse Glow & 3D Tilt)**
   - Wszystkie kafelki i karty reagują na ruch myszy – tło karty jest dynamicznie doświetlane (neonowy spotlight) podążający za kursorem.
   - Subtelny efekt trójwymiarowego wychylenia kart (tilt/paralaksa) przy najechaniu myszką.

2. **Tradycyjne Centralne Okna Modalne (Click to Reveal)**
   - Kliknięcie w kafelki KPI, karty wniosków oraz karty danych policji otwiera centralne okno modalne ze szklanym tłem (backdrop-blur) i animacją wyłaniania się.
   - Modale prezentują szczegółowy kontekst i dodatkowe statystyki z 113-stronicowego raportu (np. podział poparcia wg płci, pełna lista stanowisk 12 rad dzielnic, szczegółowe dane policji i interaktywne wykresy wezwań pogotowia).

3. **Konsensus Doradców i Głos Jakościowy**
   - Zintegrowane opinie oficjalnych miejskich ciał doradczych (Rada Seniorów, Rada ds. Osób Niepełnosprawnych, Rada Biznesu, MRDPP, MKRPA) – wszystkie 5 opinii było pozytywnych.
   - Rozwijana harmonijka (Accordion) z analizą jakościową otwartych komentarzy mieszkańców (np. postulat zakazu porannego z powodu spożycia „małpek” przed pracą, obawy o rozwój szarej strefy i melin).

4. **Piaskownica Danych (Data Sandbox) na dole strony**
   - **Narzędzie 01: Symulator Wag Demograficznych** – Suwaki dla 6 grup wiekowych pozwalają badać, jak zmiana wagi (znaczenia) danej grupy wpływa na ogólny wynik poparcia. Przycisk **„Profil GUS (Krosno)”** koryguje niedoreprezentację seniorów w ankietach internetowych, podnosząc poparcie z **55,1% do 63,3%**.
   - **Narzędzie 02: Porównywarka Dzielnic** – Zestawia bezpośrednio side-by-side dwie dowolne jednostki pomocnicze miasta (poparcie, frekwencję, punkty sprzedaży, uciążliwość hałasu, opinię Rady). Wybranie dzielnicy z głównej listy na stronie automatycznie ustawia ją w porównywarce (UX bridge).
   - **Narzędzie 03: Eksplorator Danych** – Przeszukiwana i sortowalna tabela wszystkich dzielnic z opcją natychmiastowego wygenerowania i pobrania plików **CSV** (obsługuje polskie znaki w programie Excel) oraz **JSON**.

---

## 📂 Struktura Projektu

- `index.html` — struktura i układ graficzny strony, w tym kontenery modali i Piaskownicy Danych.
- `styles.css` — zaawansowane style CSS (podświetlenia, modale, układ siatkowy, belki statusu, harmonijki, pełna responsywność RWD dla urządzeń mobilnych).
- `app.js` — logika interakcji, kalkulacji matematycznych w symulatorze wag, porównywania dzielnic, rysowania dynamicznych wykresów w modalu oraz funkcja eksportowania plików.
- `assets/images/` — wygenerowane abstrakcyjne grafiki cyber-terminalowe dopasowane do stylistyki UI.

---

## 🛠️ Jak uruchomić?

Projekt jest w pełni statyczny i **nie wymaga instalacji żadnych zależności**.
1. Pobierz folder projektu.
2. Kliknij dwukrotnie plik `index.html`, aby otworzyć go w dowolnej przeglądarce internetowej.
3. (Opcjonalnie) Możesz uruchomić lokalny serwer, np. za pomocą wtyczki *Live Server* w VS Code lub komendy:
   ```bash
   python -m http.server 8000
   ```
   a następnie otworzyć w przeglądarce adres `http://localhost:8000`.

---

## 📊 Źródło danych
Dane pochodzą z oficjalnego raportu: *„Alkohol - z ograniczeniem, czy bez? Raport z badania dot. nocnej sprzedaży alkoholu w Krośnie”*, przygotowanego przez Biuro Innowacji Społecznych Urzędu Miasta Krosna (kwiecień 2026 r.).
