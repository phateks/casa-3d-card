# casa-3d-card

Card Lovelace pentru Home Assistant cu modelul 3D al casei din Dobrovăț (parter, după planul A-04 din `docs/plan-parter-A04.pdf`). E făcut pe același motor ca `apartment-3d-card`: scena Three.js rulează într-un iframe, iar cardul îi trimite stările din HA și execută comenzile.

![Ansamblu](docs/ansamblu.png)

## Ce conține

- **Camere, la cotele din plan:** living cu bucătărie și insulă, dormitorul matrimonial cu dressing și baie, dormitorul 1, dormitorul 2 cu baie, baia mică, holul cu scara spre beci, dressingul de intrare (încălțăminte, haine, mașina de spălat și uscătorul), intrarea și cele două terase.
- **Lumini:** câte una pe tavan în fiecare cameră, pendule deasupra mesei și a insulei, aplica de la intrare, plus trei circuite pe terasă (aplicele de lângă ușa dormitorului, aplicele de lângă ușa livingului, lumina de tavan de pe terasa acoperită).
- **Draperii motorizate:** la ușa mare din living și la ușa dormitorului; în model se trag după poziția din HA.
- **Televizoare:** living, dormitor, dormitor 2; pornire/oprire, cu Wake-on-LAN când televizorul nu suportă `turn_on`.
- **Tabloul electric:** lângă ușa de intrare; la atingere deschide popup-ul de la `popups: panel`.
- **Lumina și cerul** urmează `sun.sun` și entitatea de vreme. Nordul e spre stânga planului.

## Instalare

**Prin HACS (recomandat):** HACS → ⋮ → Custom repositories → `https://github.com/phateks/casa-3d-card`, tip *Dashboard*. Instalează „Casa 3D”, apoi pune cardul pe un view de tip **Panel** (vezi `example-config.yaml`). În listă apare ca „Casa 3D” (`type: custom:house-3d-card`).

**Manual:** conținutul din `dist/` (sau din `casa-3d-card.zip` din release) în `/config/www/casa-3d-card/`, apoi Setări → Dashboards → ⋮ → Resources → `/local/casa-3d-card/casa-3d-card.js?v=1.2.0`, de tip „JavaScript module”. La fiecare versiune nouă schimbă `?v=`.

Cele patru fișiere din `dist/` trebuie să stea împreună: cardul încarcă `scene.html`, `three.min.js` și `OrbitControls.js` din același folder din care a fost încărcat el.

## Release

Release-ul e automat (`.github/workflows/release.yml`). La fiecare push pe `main` care schimbă ceva în `dist/`:

1. versiunea crește pornind de la ultimul tag:
   - **patch** implicit (1.2.0 → 1.2.1);
   - **minor** dacă un commit începe cu `feat:` / `minor:` sau conține `#minor` (1.2.0 → 1.3.0);
   - **major** dacă un commit începe cu `major:` / `breaking:` sau conține `#major` / `BREAKING CHANGE` (1.2.0 → 2.0.0);
2. versiunea se scrie în `dist/casa-3d-card.js` și în README, iar modificările se adaugă în `CHANGELOG.md` (commit `chore(release): vX.Y.Z`);
3. se face tag-ul `vX.Y.Z` și se publică release-ul cu `casa-3d-card.zip` și lista commit-urilor de la release-ul anterior.

Un commit cu `[skip release]` în mesaj nu face release. Din Actions → Release → *Run workflow* poți forța și tipul (patch/minor/major). După un release, fă **Pull** în GitHub Desktop ca să aduci commit-ul cu versiunea nouă. Nu schimba versiunea de mână.

## Utilizare

- **Atingere** pe o lumină, draperie sau TV: comută.
- **Apăsare lungă** pe o cameră: panoul camerei, cu slider pentru luminile cu dimming și pentru poziția draperiilor.
- **Apăsare lungă** pe un TV: detaliile entității din HA.
- Un câmp lăsat gol în config face obiectul să apară „în lucru”.

## Structura

```
dist/
  casa-3d-card.js    cardul + editorul vizual
  scene.html         scena 3D (geometria casei, mobilier, lumini, interacțiune)
  three.min.js       Three.js r128 (local, fără CDN)
  OrbitControls.js
docs/
  plan-parter-A04.pdf  planul după care e făcut modelul
  *.png                capturi
example-config.yaml
hacs.json
.github/workflows/release.yml
```

## Coordonatele planului (în `scene.html`)

- `x`: de la fațada din stânga planului, 0…18,10 m
- `z`: de la fațada spre terase (axa A, jos pe plan) spre axa E, 0…11,60 m
- funcția `P(x, y, z)` transformă coordonatele planului în coordonatele scenei

## Chei de dispozitiv

| Cheie | Ce e |
|---|---|
| `living`, `dining`, `island`, `kitchen` | living, masă, insulă, bucătărie |
| `hall`, `entry` | hol, aplica de la intrare |
| `master`, `dressing` | dormitor matrimonial, dressing |
| `bath`, `wc`, `bath2` | baia mare, baia mică, baia dormitorului 2 |
| `laundry` | dressingul de intrare |
| `bed1`, `bed2` | dormitoarele 1 și 2 |
| `terrace_master`, `terrace_living`, `terrace_ceiling` | luminile de pe terasă |
| `curtain_living`, `curtain_master` | draperii (`cover`) |
| `tv_living`, `tv_master`, `tv_bed2` | televizoare (`media_player`) |

Temperaturi/umiditate: `living`, `kitchen`, `hall`, `master`, `bed1`, `bed2`, `bath`, `laundry`. Senzori de geam: `living`, `master`, `bed1`, `bed2`.
