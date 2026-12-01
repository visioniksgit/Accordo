/** Extract a 6-digit Indian pincode from a formatted address string. */
export const extractPincodeFromText = (text = '') => {
  const match = String(text).match(/\b([1-9]\d{5})\b/);
  return match ? match[1] : '';
};

/**
 * Reverse-geocode lat/lng -> { address, pincode }.
 * Tries Google Maps Geocoder first; falls back to OpenStreetMap Nominatim.
 */
export const reverseGeocodeWithPincode = async (lat, lng) => {
  if (typeof window !== 'undefined' && window.google?.maps?.Geocoder) {
    try {
      const geocoded = await new Promise((resolve, reject) => {
        new window.google.maps.Geocoder().geocode(
          { location: { lat, lng } },
          (results, status) => {
            if (status === 'OK' && results?.[0]) {
              const first = results[0];
              const pinComponent = first.address_components?.find((c) =>
                c.types.includes('postal_code')
              );
              const pincode =
                pinComponent?.long_name ||
                extractPincodeFromText(first.formatted_address);
              resolve({
                address: first.formatted_address,
                pincode,
              });
            } else {
              reject(new Error(status));
            }
          }
        );
      });
      if (geocoded?.address) return geocoded;
    } catch {
      // Fall through to Nominatim
    }
  }

  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`,
    { headers: { 'Accept-Language': 'en' } }
  );
  if (!res.ok) throw new Error('Nominatim error');
  const data = await res.json();

  const a = data.address || {};
  const parts = [
    a.suburb || a.neighbourhood || a.village || a.town,
    a.city || a.county,
    a.state,
    a.postcode,
  ].filter(Boolean);

  const address = parts.length ? parts.join(', ') : data.display_name;
  const pincode = a.postcode ? String(a.postcode).trim() : extractPincodeFromText(address);

  return { address, pincode };
};
