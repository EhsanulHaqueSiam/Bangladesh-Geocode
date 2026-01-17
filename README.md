# Bangladesh Geocode 🇧🇩

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Data: UN OCHA](https://img.shields.io/badge/Data-UN%20OCHA-blue.svg)](https://data.humdata.org/dataset/cod-ab-bgd)
[![Last Updated](https://img.shields.io/badge/Last%20Updated-January%202025-green.svg)](#)

Complete administrative geographic hierarchy of Bangladesh. **Get any location info in seconds.**

> **Last Updated:** January 18, 2025  
> **Data Source:** [UN OCHA Humanitarian Data Exchange](https://data.humdata.org/dataset/cod-ab-bgd)

## 📊 Data Summary

| Level | Count |
|-------|-------|
| Divisions | 8 |
| Districts | 64 |
| Upazilas | 649 |
| Unions | 5,160 |

## 🚀 Quick Start

### Option 1: Direct JSON (Recommended)

```javascript
// Fetch from GitHub
const response = await fetch('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/bd-geocode.json');
const data = await response.json();

// Get all divisions
console.log(Object.keys(data.divisions)); 
// → ['Barishal', 'Chattogram', 'Dhaka', 'Khulna', 'Mymensingh', 'Rajshahi', 'Rangpur', 'Sylhet']

// Get districts in Dhaka
console.log(Object.keys(data.divisions.Dhaka.districts));
// → ['Dhaka', 'Faridpur', 'Gazipur', ...]
```

### Option 2: CDN (Browser)

```html
<script src="https://cdn.jsdelivr.net/gh/EhsanulHaqueSiam/Bangladesh-Geocode/api/bd-geocode.js"></script>
<script>
  BDGeocode.load('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main').then(() => {
    console.log(BDGeocode.getDivisions());
    console.log(BDGeocode.getDistricts('Dhaka'));
  });
</script>
```

### Option 3: NPM

```bash
npm install bangladesh-geocode
```

```javascript
const BDGeocode = require('bangladesh-geocode');
console.log(BDGeocode.getDivisions());
```

### Option 4: Python

```python
import json
import urllib.request

url = 'https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/bd-geocode.json'
data = json.loads(urllib.request.urlopen(url).read())

print(list(data['divisions'].keys()))
```

## 📁 Data Files

| File | Description | Size |
|------|-------------|------|
| [`data/bd-geocode.json`](data/bd-geocode.json) | Complete hierarchy | 777KB |
| [`data/bd-lookup.json`](data/bd-lookup.json) | Quick lookups | 170KB |
| [`data/divisions.json`](data/divisions.json) | Just divisions | 110B |
| [`data/districts.json`](data/districts.json) | Districts with divisions | 4KB |

## 🔍 JavaScript API

```javascript
// Load API
await BDGeocode.load('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main');

// Get divisions
BDGeocode.getDivisions()
// → ['Barishal', 'Chattogram', 'Dhaka', ...]

// Get districts in a division
BDGeocode.getDistricts('Dhaka')
// → ['Dhaka', 'Faridpur', 'Gazipur', ...]

// Get upazilas in a district
BDGeocode.getUpazilas('Gazipur')
// → ['Gazipur Sadar', 'Kaliakair', 'Kaliganj', ...]

// Get unions
BDGeocode.getUnions('Dhaka', 'Gazipur', 'Gazipur Sadar')
// → ['Baria', 'Basan', ...]

// Find division for a district
BDGeocode.getDivisionByDistrict('Gazipur')
// → 'Dhaka'

// Validate location (auto-corrects errors)
BDGeocode.validate('Chittagong', 'Comilla')
// → { valid: true, division: 'Chattogram', district: 'Cumilla', corrected: true }

// Search
BDGeocode.search('Dhaka')
// → [{ type: 'division', name: 'Dhaka' }, { type: 'district', name: 'Dhaka', division: 'Dhaka' }, ...]
```

## 📍 Data Structure

```json
{
  "metadata": {
    "source": "UN OCHA - Humanitarian Data Exchange",
    "url": "https://data.humdata.org/dataset/cod-ab-bgd",
    "last_updated": "2025-01-18"
  },
  "country": {
    "name": "Bangladesh",
    "iso2": "BD",
    "iso3": "BDG",
    "capital": "Dhaka"
  },
  "divisions": {
    "Dhaka": {
      "pcode": "BD30",
      "capital": "Dhaka",
      "districts": {
        "Gazipur": {
          "pcode": "BD3033",
          "capital": "Gazipur",
          "upazilas": {
            "Gazipur Sadar": {
              "pcode": "BD30330030",
              "unions": [
                { "name": "Baria", "pcode": "BD30333025" }
              ]
            }
          }
        }
      }
    }
  }
}
```

## 🗺️ Administrative Hierarchy

```
Bangladesh (Country)
├── 8 Divisions
│   ├── 64 Districts
│   │   ├── 649 Upazilas (507 standard + 142 city corporation)
│   │   │   └── 5,160 Unions
```

## 🔗 Live Demo

Visit: [https://ehsanulhaquesiam.github.io/Bangladesh-Geocode/](https://ehsanulhaquesiam.github.io/Bangladesh-Geocode/)

## 📜 Data Source

- **Provider:** [UN OCHA Humanitarian Data Exchange](https://data.humdata.org/dataset/cod-ab-bgd)
- **Dataset:** Bangladesh - Subnational Administrative Boundaries
- **Last Updated:** June 2025
- **License:** [CC BY-IGO](https://creativecommons.org/licenses/by/3.0/igo/)

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report issues
- Submit pull requests
- Suggest improvements

## 📄 License

MIT License - Use freely!

---

Made with ❤️ for Bangladesh 🇧🇩
