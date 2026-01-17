/**
 * Bangladesh Geocode API
 * Complete administrative geographic hierarchy of Bangladesh
 * 
 * @author Bangladesh Geocode Project
 * @license MIT
 * @see https://github.com/EhsanulHaqueSiam/bangladesh-geocode
 */

const BDGeocode = (function () {
    // Data will be loaded here
    let data = null;
    let lookup = null;

    // Alias mappings for common name variations
    const aliases = {
        'chittagong': 'Chattogram',
        'barisal': 'Barishal',
        'comilla': 'Cumilla',
        'jessore': 'Jashore',
        'bogra': 'Bogura',
        "cox's bazar": "Cox's Bazar",
        'coxs bazar': "Cox's Bazar",
    };

    function normalize(name) {
        if (!name) return null;
        const lower = name.toString().trim().toLowerCase();
        return aliases[lower] || name.toString().trim();
    }

    return {
        /**
         * Initialize with data (call this first if loading manually)
         */
        init: function (hierarchyData, lookupData) {
            data = hierarchyData;
            lookup = lookupData;
        },

        /**
         * Load data from URLs (async)
         */
        load: async function (baseUrl = '') {
            const [hierarchyRes, lookupRes] = await Promise.all([
                fetch(`${baseUrl}/data/bd-geocode.json`),
                fetch(`${baseUrl}/data/bd-lookup.json`)
            ]);
            data = await hierarchyRes.json();
            lookup = await lookupRes.json();
            return this;
        },

        /**
         * Get all divisions
         * @returns {string[]} Array of division names
         */
        getDivisions: function () {
            return lookup?.all_divisions || Object.keys(data?.divisions || {});
        },

        /**
         * Get districts in a division
         * @param {string} division - Division name
         * @returns {string[]} Array of district names
         */
        getDistricts: function (division) {
            const div = normalize(division);
            return lookup?.division_to_districts?.[div] ||
                Object.keys(data?.divisions?.[div]?.districts || {});
        },

        /**
         * Get all districts
         * @returns {string[]} Array of all district names
         */
        getAllDistricts: function () {
            return lookup?.all_districts || [];
        },

        /**
         * Get upazilas in a district
         * @param {string} district - District name
         * @returns {string[]} Array of upazila names
         */
        getUpazilas: function (district) {
            const dist = normalize(district);
            return lookup?.district_to_upazilas?.[dist] || [];
        },

        /**
         * Get all upazilas
         * @returns {string[]} Array of all upazila names
         */
        getAllUpazilas: function () {
            return lookup?.all_upazilas || [];
        },

        /**
         * Get unions in an upazila
         * @param {string} division - Division name
         * @param {string} district - District name  
         * @param {string} upazila - Upazila name
         * @returns {string[]} Array of union names
         */
        getUnions: function (division, district, upazila) {
            const div = normalize(division);
            const dist = normalize(district);
            try {
                const unions = data.divisions[div].districts[dist].upazilas[upazila]?.unions || [];
                return unions.map(u => u.name);
            } catch {
                return [];
            }
        },

        /**
         * Get division for a district
         * @param {string} district - District name
         * @returns {string|null} Division name or null
         */
        getDivisionByDistrict: function (district) {
            const dist = normalize(district);
            return lookup?.district_to_division?.[dist] || null;
        },

        /**
         * Get division for an upazila
         * @param {string} upazila - Upazila name
         * @returns {string|null} Division name or null
         */
        getDivisionByUpazila: function (upazila) {
            const districts = lookup?.upazila_to_districts?.[upazila];
            if (districts && districts.length > 0) {
                return this.getDivisionByDistrict(districts[0]);
            }
            return null;
        },

        /**
         * Validate and correct a location
         * @param {string} division - Division name
         * @param {string} district - District name
         * @returns {Object} Validation result with corrections
         */
        validate: function (division, district) {
            const normDiv = normalize(division);
            const normDist = normalize(district);

            // Check if district exists
            const correctDiv = this.getDivisionByDistrict(normDist);

            if (!correctDiv) {
                return {
                    valid: false,
                    division: normDiv,
                    district: normDist,
                    error: 'District not found'
                };
            }

            const isCorrect = correctDiv === normDiv;

            return {
                valid: isCorrect,
                division: correctDiv,
                district: normDist,
                corrected: !isCorrect,
                original: isCorrect ? null : { division, district }
            };
        },

        /**
         * Search for a location by name
         * @param {string} query - Search query
         * @returns {Object[]} Array of matching locations
         */
        search: function (query) {
            if (!query || query.length < 2) return [];

            const q = query.toLowerCase();
            const results = [];

            // Search divisions
            for (const div of this.getDivisions()) {
                if (div.toLowerCase().includes(q)) {
                    results.push({ type: 'division', name: div });
                }
            }

            // Search districts
            for (const dist of this.getAllDistricts()) {
                if (dist.toLowerCase().includes(q)) {
                    results.push({
                        type: 'district',
                        name: dist,
                        division: this.getDivisionByDistrict(dist)
                    });
                }
            }

            // Search upazilas (limit to first 20)
            let upazilaCount = 0;
            for (const upz of this.getAllUpazilas()) {
                if (upz.toLowerCase().includes(q)) {
                    const districts = lookup?.upazila_to_districts?.[upz] || [];
                    results.push({
                        type: 'upazila',
                        name: upz,
                        districts: districts
                    });
                    if (++upazilaCount >= 20) break;
                }
            }

            return results;
        },

        /**
         * Get full data object
         * @returns {Object} Complete hierarchy data
         */
        getData: function () {
            return data;
        },

        /**
         * Get country info
         * @returns {Object} Country information
         */
        getCountry: function () {
            return data?.country || null;
        }
    };
})();

// Export for different environments
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BDGeocode;
}
if (typeof window !== 'undefined') {
    window.BDGeocode = BDGeocode;
}
