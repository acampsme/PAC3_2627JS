# Resum dels canvis de la PEC3

S'han incorporat al projecte Angular els canvis necessaris per cobrir els exercicis de la PEC3:

1. **Angular Material:** s'han afegit Angular Material i CDK, el tema visual i les animacions.
2. **Formularis i CRUD:** els formularis i les taules de posts i categories ara utilitzen components i taules de Material.
3. **Càrrega global:** s'ha afegit una capa de pantalla completa amb indicador de càrrega, vinculada als estats de NgRx.
4. **Navegació global:** s'ha afegit un menú Material persistent i responsive; no es mostra cap footer, tal com demana l'enunciat.
5. **Inici animat:** els posts es mostren en targetes amb animació d'entrada i accions de m'agrada/no m'agrada.
6. **Dashboard:** s'hi mostra un gràfic de barres amb Chart.js, carregat de manera diferida, per comparar els totals de m'agrada i no m'agrada.
7. **Targeta reutilitzable:** s'ha creat `app-post-card`, que mostra les dades del post, les categories i les accions disponibles.
8. **Controls reutilitzables:** s'han creat controls Material de text, correu electrònic, contrasenya i data, que reben els `FormControl` dels formularis.
9. **Notificacions:** s'ha afegit un servei basat en signals i un toast global amb missatges d'èxit, error i informació, i tancament automàtic.
10. **Rutes de creació:** s'han afegit les rutes per crear posts i categories.

## Validació

- `npm run build`: completat correctament i Chart.js queda en un chunk diferit. La build avisa que el bundle inicial supera el pressupost de 500 kB.
- Tests enfocats del layout i del dashboard: 4/4 correctes.
