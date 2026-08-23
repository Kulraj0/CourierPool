export type IndiaPlace = { name: string; city?: string; state: string; aliases?: string[] };

const p = (name: string, state: string, city?: string, aliases?: string[]): IndiaPlace => ({ name, state, city, aliases });

export const INDIA_PLACES: IndiaPlace[] = [
  p("Rohini", "Delhi", "New Delhi", ["rohi"]), p("Dwarka", "Delhi", "New Delhi"), p("Saket", "Delhi", "New Delhi"),
  p("Vasant Kunj", "Delhi", "New Delhi"), p("Karol Bagh", "Delhi", "New Delhi"), p("Connaught Place", "Delhi", "New Delhi", ["CP"]),
  p("Lajpat Nagar", "Delhi", "New Delhi"), p("Hauz Khas", "Delhi", "New Delhi"), p("Janakpuri", "Delhi", "New Delhi"),
  p("Pitampura", "Delhi", "New Delhi"), p("New Delhi", "Delhi"), p("Delhi", "Delhi"),
  p("Gurugram", "Haryana", undefined, ["Gurgaon"]), p("Faridabad", "Haryana"), p("Ambala", "Haryana"), p("Panipat", "Haryana"),
  p("Sonipat", "Haryana"), p("Karnal", "Haryana"), p("Hisar", "Haryana"), p("Rohtak", "Haryana"), p("Kurukshetra", "Haryana"),
  p("Chandigarh", "Chandigarh"), p("Mohali", "Punjab", undefined, ["SAS Nagar"]), p("Zirakpur", "Punjab"), p("Panchkula", "Haryana"),
  p("Ludhiana", "Punjab"), p("Amritsar", "Punjab"), p("Jalandhar", "Punjab"), p("Patiala", "Punjab"), p("Bathinda", "Punjab"),
  p("Pathankot", "Punjab"), p("Moga", "Punjab"), p("Hoshiarpur", "Punjab"),
  p("Jaipur", "Rajasthan"), p("Jodhpur", "Rajasthan"), p("Udaipur", "Rajasthan"), p("Kota", "Rajasthan"), p("Ajmer", "Rajasthan"),
  p("Bikaner", "Rajasthan"), p("Alwar", "Rajasthan"), p("Pushkar", "Rajasthan", "Ajmer"),
  p("Mumbai", "Maharashtra", undefined, ["Bombay"]), p("Bandra", "Maharashtra", "Mumbai"), p("Andheri", "Maharashtra", "Mumbai"),
  p("Powai", "Maharashtra", "Mumbai"), p("Navi Mumbai", "Maharashtra"), p("Thane", "Maharashtra"), p("Pune", "Maharashtra"),
  p("Nagpur", "Maharashtra"), p("Nashik", "Maharashtra"), p("Aurangabad", "Maharashtra", undefined, ["Chhatrapati Sambhajinagar"]),
  p("Bengaluru", "Karnataka", undefined, ["Bangalore"]), p("Whitefield", "Karnataka", "Bengaluru"), p("Koramangala", "Karnataka", "Bengaluru"),
  p("Indiranagar", "Karnataka", "Bengaluru"), p("Electronic City", "Karnataka", "Bengaluru"), p("Mysuru", "Karnataka", undefined, ["Mysore"]),
  p("Mangaluru", "Karnataka", undefined, ["Mangalore"]), p("Hubballi", "Karnataka", undefined, ["Hubli"]),
  p("Chennai", "Tamil Nadu", undefined, ["Madras"]), p("T Nagar", "Tamil Nadu", "Chennai"), p("Velachery", "Tamil Nadu", "Chennai"),
  p("Coimbatore", "Tamil Nadu"), p("Madurai", "Tamil Nadu"), p("Tiruchirappalli", "Tamil Nadu", undefined, ["Trichy"]), p("Salem", "Tamil Nadu"),
  p("Hyderabad", "Telangana"), p("Gachibowli", "Telangana", "Hyderabad"), p("HITEC City", "Telangana", "Hyderabad"),
  p("Secunderabad", "Telangana"), p("Warangal", "Telangana"),
  p("Kochi", "Kerala", undefined, ["Cochin"]), p("Thiruvananthapuram", "Kerala", undefined, ["Trivandrum"]), p("Kozhikode", "Kerala", undefined, ["Calicut"]),
  p("Thrissur", "Kerala"), p("Alappuzha", "Kerala", undefined, ["Alleppey"]), p("Munnar", "Kerala", "Idukki"),
  p("Kolkata", "West Bengal", undefined, ["Calcutta"]), p("Salt Lake", "West Bengal", "Kolkata", ["Bidhannagar"]),
  p("Howrah", "West Bengal"), p("Siliguri", "West Bengal"), p("Darjeeling", "West Bengal"),
  p("Ahmedabad", "Gujarat"), p("Surat", "Gujarat"), p("Vadodara", "Gujarat", undefined, ["Baroda"]), p("Rajkot", "Gujarat"),
  p("Gandhinagar", "Gujarat"), p("Bhavnagar", "Gujarat"),
  p("Lucknow", "Uttar Pradesh"), p("Noida", "Uttar Pradesh"), p("Greater Noida", "Uttar Pradesh"), p("Ghaziabad", "Uttar Pradesh"),
  p("Agra", "Uttar Pradesh"), p("Varanasi", "Uttar Pradesh", undefined, ["Banaras", "Kashi"]), p("Kanpur", "Uttar Pradesh"),
  p("Prayagraj", "Uttar Pradesh", undefined, ["Allahabad"]), p("Meerut", "Uttar Pradesh"), p("Mathura", "Uttar Pradesh"),
  p("Dehradun", "Uttarakhand"), p("Haridwar", "Uttarakhand"), p("Rishikesh", "Uttarakhand"), p("Nainital", "Uttarakhand"),
  p("Shimla", "Himachal Pradesh"), p("Manali", "Himachal Pradesh", "Kullu"), p("Dharamshala", "Himachal Pradesh"), p("Solan", "Himachal Pradesh"),
  p("Patna", "Bihar"), p("Gaya", "Bihar"), p("Muzaffarpur", "Bihar"), p("Ranchi", "Jharkhand"), p("Jamshedpur", "Jharkhand"),
  p("Bhubaneswar", "Odisha"), p("Cuttack", "Odisha"), p("Puri", "Odisha"), p("Guwahati", "Assam"), p("Shillong", "Meghalaya"),
  p("Bhopal", "Madhya Pradesh"), p("Indore", "Madhya Pradesh"), p("Gwalior", "Madhya Pradesh"), p("Jabalpur", "Madhya Pradesh"),
  p("Raipur", "Chhattisgarh"), p("Goa", "Goa"), p("Panaji", "Goa"), p("Margao", "Goa"), p("Vasco da Gama", "Goa"),
  p("Srinagar", "Jammu and Kashmir"), p("Jammu", "Jammu and Kashmir"), p("Leh", "Ladakh"), p("Gangtok", "Sikkim"),
  p("Itanagar", "Arunachal Pradesh"), p("Imphal", "Manipur"), p("Aizawl", "Mizoram"), p("Kohima", "Nagaland"), p("Agartala", "Tripura")
];

export const placeLabel = (place: IndiaPlace) => [place.name, place.city, place.state].filter((value, index, all) => value && all.indexOf(value) === index).join(", ");

const normalize = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");

export function findIndiaPlaces(query: string, limit = 7) {
  const needle = normalize(query);
  if (!needle) return [];
  return INDIA_PLACES.map(place => {
    const terms = [place.name, place.city, place.state, ...(place.aliases ?? [])].filter(Boolean).map(value => normalize(value!));
    const starts = terms.some(value => value.startsWith(needle));
    const contains = terms.some(value => value.includes(needle)) || normalize(placeLabel(place)).includes(needle);
    return { place, score: starts ? 0 : contains ? 1 : 2 };
  }).filter(result => result.score < 2).sort((a, b) => a.score - b.score || a.place.name.localeCompare(b.place.name)).slice(0, limit).map(result => result.place);
}
