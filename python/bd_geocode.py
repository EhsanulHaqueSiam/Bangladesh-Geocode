"""
Bangladesh Geocode Python Package
Complete administrative geographic hierarchy of Bangladesh

Usage:
    from bd_geocode import BDGeocode
    
    geo = BDGeocode()
    print(geo.get_divisions())
    print(geo.get_districts('Dhaka'))
"""

import json
import os
from pathlib import Path
from typing import List, Dict, Optional, Any
from difflib import get_close_matches


class BDGeocode:
    """Bangladesh Geographic Data API."""
    
    # Common name aliases
    ALIASES = {
        'chittagong': 'Chattogram',
        'barisal': 'Barishal',
        'comilla': 'Cumilla',
        'jessore': 'Jashore',
        'bogra': 'Bogura',
        "cox's bazar": "Cox's Bazar",
        'coxs bazar': "Cox's Bazar",
    }
    
    def __init__(self, data_path: Optional[str] = None):
        """
        Initialize the geocode API.
        
        Args:
            data_path: Path to data directory (default: package data)
        """
        if data_path is None:
            data_path = Path(__file__).parent.parent / 'data'
        else:
            data_path = Path(data_path)
        
        # Load data files
        with open(data_path / 'bd-geocode.json', 'r', encoding='utf-8') as f:
            self.data = json.load(f)
        
        with open(data_path / 'bd-lookup.json', 'r', encoding='utf-8') as f:
            self.lookup = json.load(f)
        
        # Build lowercase lookups for fuzzy matching
        self._div_lower = {d.lower(): d for d in self.lookup['all_divisions']}
        self._dist_lower = {d.lower(): d for d in self.lookup['all_districts']}
        self._upz_lower = {u.lower(): u for u in self.lookup['all_upazilas']}
    
    def _normalize(self, name: str) -> Optional[str]:
        """Normalize and apply aliases to a name."""
        if not name:
            return None
        name = str(name).strip()
        lower = name.lower()
        return self.ALIASES.get(lower, name)
    
    def _find_division(self, name: str) -> Optional[str]:
        """Find correct division name with fuzzy matching."""
        name = self._normalize(name)
        if not name:
            return None
        
        lower = name.lower()
        if lower in self._div_lower:
            return self._div_lower[lower]
        
        matches = get_close_matches(lower, self._div_lower.keys(), n=1, cutoff=0.75)
        return self._div_lower[matches[0]] if matches else None
    
    def _find_district(self, name: str) -> Optional[str]:
        """Find correct district name with fuzzy matching."""
        name = self._normalize(name)
        if not name:
            return None
        
        lower = name.lower()
        if lower in self._dist_lower:
            return self._dist_lower[lower]
        
        matches = get_close_matches(lower, self._dist_lower.keys(), n=1, cutoff=0.7)
        return self._dist_lower[matches[0]] if matches else None
    
    # =========================================================================
    # Public API
    # =========================================================================
    
    def get_country(self) -> Dict[str, Any]:
        """Get country information."""
        return self.data.get('country', {})
    
    def get_divisions(self) -> List[str]:
        """Get all division names."""
        return self.lookup['all_divisions'].copy()
    
    def get_districts(self, division: Optional[str] = None) -> List[str]:
        """
        Get districts.
        
        Args:
            division: If provided, get districts in this division only
            
        Returns:
            List of district names
        """
        if division:
            div = self._find_division(division)
            return self.lookup['division_to_districts'].get(div, [])
        return self.lookup['all_districts'].copy()
    
    def get_upazilas(self, district: Optional[str] = None) -> List[str]:
        """
        Get upazilas.
        
        Args:
            district: If provided, get upazilas in this district only
            
        Returns:
            List of upazila names
        """
        if district:
            dist = self._find_district(district)
            return self.lookup['district_to_upazilas'].get(dist, [])
        return self.lookup['all_upazilas'].copy()
    
    def get_unions(self, division: str, district: str, upazila: str) -> List[str]:
        """
        Get unions in an upazila.
        
        Args:
            division: Division name
            district: District name
            upazila: Upazila name
            
        Returns:
            List of union names
        """
        div = self._find_division(division)
        dist = self._find_district(district)
        
        try:
            unions = self.data['divisions'][div]['districts'][dist]['upazilas'][upazila].get('unions', [])
            return [u['name'] for u in unions]
        except (KeyError, TypeError):
            return []
    
    def get_division_by_district(self, district: str) -> Optional[str]:
        """Get the division that contains a district."""
        dist = self._find_district(district)
        return self.lookup['district_to_division'].get(dist)
    
    def get_division_by_upazila(self, upazila: str) -> Optional[str]:
        """Get the division that contains an upazila."""
        districts = self.lookup['upazila_to_districts'].get(upazila, [])
        if districts:
            return self.get_division_by_district(districts[0])
        return None
    
    def validate(self, division: str, district: str) -> Dict[str, Any]:
        """
        Validate and correct a division-district pair.
        
        Args:
            division: Division name
            district: District name
            
        Returns:
            Dict with validation result and corrections
        """
        norm_div = self._find_division(division)
        norm_dist = self._find_district(district)
        
        if not norm_dist:
            return {
                'valid': False,
                'division': division,
                'district': district,
                'error': 'District not found'
            }
        
        correct_div = self.get_division_by_district(norm_dist)
        is_correct = correct_div == norm_div
        
        return {
            'valid': is_correct,
            'division': correct_div,
            'district': norm_dist,
            'corrected': not is_correct,
            'original': {'division': division, 'district': district} if not is_correct else None
        }
    
    def search(self, query: str, limit: int = 20) -> List[Dict[str, Any]]:
        """
        Search for locations by name.
        
        Args:
            query: Search query
            limit: Maximum results
            
        Returns:
            List of matching locations
        """
        if not query or len(query) < 2:
            return []
        
        q = query.lower()
        results = []
        
        # Search divisions
        for div in self.get_divisions():
            if q in div.lower():
                results.append({'type': 'division', 'name': div})
        
        # Search districts
        for dist in self.get_districts():
            if q in dist.lower():
                results.append({
                    'type': 'district',
                    'name': dist,
                    'division': self.get_division_by_district(dist)
                })
        
        # Search upazilas
        for upz in self.get_upazilas():
            if len(results) >= limit:
                break
            if q in upz.lower():
                districts = self.lookup['upazila_to_districts'].get(upz, [])
                results.append({
                    'type': 'upazila',
                    'name': upz,
                    'districts': districts
                })
        
        return results[:limit]


# Module-level convenience functions
_instance = None

def get_instance() -> BDGeocode:
    """Get singleton instance."""
    global _instance
    if _instance is None:
        _instance = BDGeocode()
    return _instance

def get_divisions() -> List[str]:
    """Get all divisions."""
    return get_instance().get_divisions()

def get_districts(division: Optional[str] = None) -> List[str]:
    """Get districts."""
    return get_instance().get_districts(division)

def get_upazilas(district: Optional[str] = None) -> List[str]:
    """Get upazilas."""
    return get_instance().get_upazilas(district)

def validate(division: str, district: str) -> Dict[str, Any]:
    """Validate location."""
    return get_instance().validate(division, district)
