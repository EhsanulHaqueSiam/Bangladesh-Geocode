declare module 'bangladesh-geocode' {
    interface Country {
        name: string;
        iso2: string;
        iso3: string;
        pcode: string;
        capital: string;
    }

    interface Union {
        name: string;
        pcode: string;
    }

    interface Upazila {
        pcode: string;
        name_en: string;
        capital?: string;
        unions: Union[];
    }

    interface District {
        pcode: string;
        name_en: string;
        capital?: string;
        upazilas: Record<string, Upazila>;
    }

    interface Division {
        pcode: string;
        name_en: string;
        capital?: string;
        districts: Record<string, District>;
    }

    interface BDGeocodeData {
        metadata: {
            source: string;
            url: string;
            last_updated: string;
        };
        country: Country;
        divisions: Record<string, Division>;
    }

    interface ValidationResult {
        valid: boolean;
        division: string;
        district: string;
        corrected: boolean;
        original?: { division: string; district: string };
        error?: string;
    }

    interface SearchResult {
        type: 'division' | 'district' | 'upazila';
        name: string;
        division?: string;
        districts?: string[];
    }

    namespace BDGeocode {
        function init(hierarchyData: BDGeocodeData, lookupData: any): void;
        function load(baseUrl?: string): Promise<typeof BDGeocode>;
        function getDivisions(): string[];
        function getDistricts(division?: string): string[];
        function getAllDistricts(): string[];
        function getUpazilas(district?: string): string[];
        function getAllUpazilas(): string[];
        function getUnions(division: string, district: string, upazila: string): string[];
        function getDivisionByDistrict(district: string): string | null;
        function getDivisionByUpazila(upazila: string): string | null;
        function validate(division: string, district: string): ValidationResult;
        function search(query: string): SearchResult[];
        function getData(): BDGeocodeData;
        function getCountry(): Country;
    }

    export = BDGeocode;
}
