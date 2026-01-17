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

## 📁 Available Formats

| Format | Files | Best For |
|--------|-------|----------|
| **JSON** | `bd-geocode.json`, `bd-lookup.json` | Web apps, APIs, JavaScript |
| **CSV** | `divisions.csv`, `districts.csv`, `upazilas.csv`, `unions.csv` | Data analysis, Excel, R, Python |
| **SQL** | `schema.sql` | Databases, backend apps |
| **JavaScript** | `bd-geocode.js` | Browser apps, Node.js |
| **Python** | `bd_geocode.py` | Data science, ML, scripts |
| **TypeScript** | `bd-geocode.d.ts` | Type-safe development |

## 🚀 Quick Start

### For Developers (JavaScript)

```javascript
// Fetch directly
const data = await fetch('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/bd-geocode.json').then(r => r.json());
console.log(Object.keys(data.divisions)); // ['Barishal', 'Chattogram', 'Dhaka', ...]
```

### For Data Scientists (Python/Pandas)

```python
import pandas as pd

# Load any CSV
divisions = pd.read_csv('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/divisions.csv')
districts = pd.read_csv('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/districts.csv')
upazilas = pd.read_csv('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/upazilas.csv')
unions = pd.read_csv('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/unions.csv')

print(districts.head())
```

### For LLM/AI Applications

```python
import json
import urllib.request

# Get complete hierarchy for RAG/context
url = 'https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main/data/bd-geocode.json'
geo_data = json.loads(urllib.request.urlopen(url).read())

# Use in prompts
divisions = list(geo_data['divisions'].keys())
# → "Valid divisions in Bangladesh: Barishal, Chattogram, Dhaka, Khulna, Mymensingh, Rajshahi, Rangpur, Sylhet"
```

### For Database (SQL)

```sql
-- Import schema
\i schema.sql

-- Query examples
SELECT d.name as district, div.name as division 
FROM districts d 
JOIN divisions div ON d.division_id = div.id;
```

### CDN (Browser)

```html
<script src="https://cdn.jsdelivr.net/gh/EhsanulHaqueSiam/Bangladesh-Geocode/api/bd-geocode.js"></script>
<script>
  BDGeocode.load('https://raw.githubusercontent.com/EhsanulHaqueSiam/Bangladesh-Geocode/main').then(() => {
    console.log(BDGeocode.getDivisions());
  });
</script>
```

## 📂 File Structure

```
data/
├── bd-geocode.json      # Complete hierarchy (777KB)
├── bd-lookup.json       # Quick lookups (170KB)
├── divisions.json       # Just divisions
├── districts.json       # Districts with divisions
├── divisions.csv        # CSV: 8 divisions
├── districts.csv        # CSV: 64 districts
├── upazilas.csv         # CSV: 649 upazilas
├── unions.csv           # CSV: 5,160 unions
├── bd-geocode-flat.csv  # CSV: Complete flat table
└── schema.sql           # SQL schema + data

api/
├── bd-geocode.js        # JavaScript API
└── bd-geocode.d.ts      # TypeScript definitions

python/
└── bd_geocode.py        # Python API
```

## 🔍 JavaScript API

```javascript
BDGeocode.getDivisions()           // Get all 8 divisions
BDGeocode.getDistricts('Dhaka')    // Get districts in Dhaka
BDGeocode.getUpazilas('Gazipur')   // Get upazilas in Gazipur
BDGeocode.validate('Chittagong', 'Comilla')  // Auto-correct to Chattogram, Cumilla
BDGeocode.search('Dhaka')          // Search any location
```

## 📍 Data Structure

```json
{
  "divisions": {
    "Dhaka": {
      "pcode": "BD30",
      "districts": {
        "Gazipur": {
          "pcode": "BD3033",
          "upazilas": {
            "Gazipur Sadar": {
              "pcode": "BD30330030",
              "unions": [{"name": "Baria", "pcode": "BD30333025"}]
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
Bangladesh
├── 8 Divisions
│   └── 64 Districts
│       └── 649 Upazilas
│           └── 5,160 Unions
```

## 🔗 Links

- **Live Demo:** [https://ehsanulhaquesiam.github.io/Bangladesh-Geocode/](https://ehsanulhaquesiam.github.io/Bangladesh-Geocode/)
- **Data Source:** [UN OCHA](https://data.humdata.org/dataset/cod-ab-bgd)

## 📄 License

MIT License - Use freely!

---

Made with ❤️ for Bangladesh 🇧🇩
