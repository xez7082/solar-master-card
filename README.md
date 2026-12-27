# ☀️ Nexus Solar Master

[![Rejoindre le Discord Nexus](https://img.shields.io/badge/Discord-Rejoindre-5865F2?logo=discord&logoColor=white)](https://discord.gg/KV7V337FuM)

> 💬 **Une question, une idée, un bug ?** Rejoignez le Discord Nexus : https://discord.gg/KV7V337FuM
>
> ⭐ **Ce projet vous est utile ?** Mettez-lui une étoile, en haut à droite de cette page : cela aide les autres à le trouver.

*Anciennement « Solar Master Card ».*

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg?style=for-the-badge)](https://github.com/hacs/integration)
![version](https://img.shields.io/badge/version-48.9.9-blue.svg?style=for-the-badge)
![license](https://img.shields.io/badge/license-MIT-green.svg?style=for-the-badge)
![hass_version](https://img.shields.io/badge/Home%20Assistant-2024.1+-blueviolet.svg?style=for-the-badge)

Une carte personnalisée pour **Home Assistant** conçue pour offrir un suivi visuel complet et élégant de votre production solaire et des données météo. L'interface utilise un style "Glassmorphism" avec des accents néon pour une intégration parfaite dans n'importe quel tableau de bord moderne.

## 📸 Aperçu

| Production Solaire & Objectifs | Météo & Éléments |
| :---: | :---: |
| ![Solaire Principal](https://raw.githubusercontent.com/xez7082/solar-master-card/main/img/asolar.png) | ![Météo et Lune](https://raw.githubusercontent.com/xez7082/solar-master-card/main/img/asolar1.png) |

| Détails des Panneaux | Vue Globale Interface |
| :---: | :---: |
| ![Détails Panneaux](https://raw.githubusercontent.com/xez7082/solar-master-card/main/img/asolar2.png) | ![Interface Complète](https://raw.githubusercontent.com/xez7082/solar-master-card/main/img/asolar3.png) |

---

## ✨ Fonctionnalités clés

### 🔋 Gestion Solaire (Onglet 1)
- **Monitoring en temps réel** : Production du mois (kWh) avec indicateur de consommation réseau ou d'exportation.
- **Suivi des Objectifs** : Calcul automatique du pourcentage de réalisation de l'objectif mensuel avec barre de progression segmentée.
- **Cercles Néon XL** : Visualisation de jusqu'à 4 chaînes de panneaux pour une lecture immédiate.
- **Grille de Données** : 6 emplacements pour des capteurs de performance (Énergie totale, Intensité, Volts, etc.).
- **Unités automatiques** : W/kW et Wh/kWh sont convertis automatiquement.

### ☁️ Station Météo (Onglet 2)
- **Arc Solaire Dynamique** : Visualisation de la course du soleil, de l'élévation en degrés et des heures précises de lever/coucher.
- **Phase Lunaire Intelligente** : Traduction automatique des phases de la lune en français (ex: "Gibbeuse croissante").
- **Grille 3x3 de Capteurs** : 9 icônes et valeurs agrandies pour la température, l'humidité, le vent, les UV, etc.

---

## 🚀 Installation

### Méthode 1 : Via HACS (Recommandé)

1. Ouvrez **HACS** dans votre instance Home Assistant.
2. Cliquez sur les **trois petits points** en haut à droite et choisissez **Dépôts personnalisés**.
3. Copiez l'URL de ce dépôt GitHub : `https://github.com/xez7082/solar-master-card`
4. Sélectionnez la catégorie **Tableau de bord** (anciennement *Lovelace*) et cliquez sur **Ajouter**.
5. Recherchez la carte `Solar Master Card` dans l'interface HACS et cliquez sur **Télécharger**.
6. Une fois le téléchargement terminé, cliquez sur **Recharger** (ou videz le cache de votre navigateur).

---

### Méthode 2 : Installation Manuelle

1. Téléchargez le fichier `dist/solar-master-card.js` depuis ce dépôt.
2. Copiez le fichier dans votre dossier `/config/www/`.
3. Ajoutez la ressource dans votre tableau de bord Home Assistant :
   - **Paramètres** > **Tableaux de bord** > **Ressources**.
   - URL : `/local/solar-master-card.js`
   - Type : `JavaScript Module`.

---

## ⚙️ Configuration YAML (Exemple)

Tout est aussi réglable dans l'éditeur visuel de la carte.

```yaml
type: custom:solar-master-card
card_height: 570
# --- Solaire ---
total_now: sensor.production_du_mois      # production du MOIS (kWh ou Wh)
solar_target: sensor.objectif_mensuel_kwh
conso_entity: sensor.puissance_reseau     # + pour import, - pour export
autoconso_pct: sensor.autoconsommation_jour
autoconso_nuit: sensor.autoconso_nuit
# Panneaux (cercles, 1 à 4)
p1_w: sensor.panneaux_sud_watts
p1_name: "SUD"
p1_max: 1400                              # puissance crête en Wc
# Informations (4 à 9)
d4_entity: sensor.production_annuelle
d4_label: "Total année"
# --- Météo ---
weather_entity: weather.maison
moon_entity: sensor.moon_phase            # optionnel : phase calculée sinon
w1_e: sensor.ext_temp                     # 1 à 9
w1_l: "Temp"
w1_i: "mdi:thermometer"
# --- Batteries (1 à 4) ---
b1_n: "Batterie"
b1_s: sensor.batterie_soc
b1_out: sensor.batterie_puissance         # négatif = charge, positif = décharge
b1_inv: false                             # true si votre capteur est positif en charge
b1_t: sensor.batterie_temperature
# --- Économies ---
eco_money: sensor.economies_totales
eco_day_euro: sensor.gain_jour
main_cons: sensor.conso_maison
e1_e: sensor.tarif_kwh                    # 1 à 6
e1_l: "Tarif"
```

### 🌄 Images de ciel (optionnel)

Sans image, l'onglet Météo affiche un dégradé jour/nuit. Pour un fond photographique, placez vos images PNG dans `/config/www/sky/` (ou un autre dossier, avec l'option `sky_path`) :

`sky-clear-day`, `sky-clear-dawn`, `sky-clear-dusk`, `sky-night-clear`, `sky-partlycloudy-day`, `sky-partlycloudy-night`, `sky-cloudy-day`, `sky-cloudy-night`, `sky-rainy-day`, `sky-rainy-night`, `sky-snowy-day`, `sky-fog-day`, `sky-thunderstorm`.
