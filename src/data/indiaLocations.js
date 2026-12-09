/**
 * Complete catalog of all 28 States and 8 Union Territories of India (36 total),
 * major cities & student hubs with their primary Head Post Office (HPO/GPO) 6-digit PIN codes.
 * Owners and students can also enter any custom 6-digit Indian PIN code or town name.
 */

export const INDIA_STATES_AND_UTS = [
  {
    name: 'Andhra Pradesh',
    type: 'State',
    pinRange: '515–534',
    cities: [
      { name: 'Amaravati', pincode: '522020' },
      { name: 'Anantapur', pincode: '515001' },
      { name: 'Eluru', pincode: '534001' },
      { name: 'Guntur', pincode: '522001' },
      { name: 'Kadapa', pincode: '516001' },
      { name: 'Kakinada', pincode: '533001' },
      { name: 'Kurnool', pincode: '518001' },
      { name: 'Nellore', pincode: '524001' },
      { name: 'Ongole', pincode: '523001' },
      { name: 'Rajahmundry', pincode: '533101' },
      { name: 'Tirupati', pincode: '517501' },
      { name: 'Vijayawada', pincode: '520001' },
      { name: 'Visakhapatnam', pincode: '530001' },
      { name: 'Vizianagaram', pincode: '535001' },
    ],
  },
  {
    name: 'Arunachal Pradesh',
    type: 'State',
    pinRange: '790–792',
    cities: [
      { name: 'Itanagar', pincode: '791111' },
      { name: 'Naharlagun', pincode: '791110' },
      { name: 'Pasighat', pincode: '791102' },
      { name: 'Tawang', pincode: '790104' },
      { name: 'Ziro', pincode: '791120' },
    ],
  },
  {
    name: 'Assam',
    type: 'State',
    pinRange: '781–788',
    cities: [
      { name: 'Dibrugarh', pincode: '786001' },
      { name: 'Dispur', pincode: '781006' },
      { name: 'Guwahati', pincode: '781001' },
      { name: 'Jorhat', pincode: '785001' },
      { name: 'Nagaon', pincode: '782001' },
      { name: 'Silchar', pincode: '788001' },
      { name: 'Tezpur', pincode: '784001' },
      { name: 'Tinsukia', pincode: '786125' },
    ],
  },
  {
    name: 'Bihar',
    type: 'State',
    pinRange: '800–855',
    cities: [
      { name: 'Arrah', pincode: '802301' },
      { name: 'Begusarai', pincode: '851101' },
      { name: 'Bhagalpur', pincode: '812001' },
      { name: 'Darbhanga', pincode: '846004' },
      { name: 'Gaya', pincode: '823001' },
      { name: 'Muzaffarpur', pincode: '842001' },
      { name: 'Patna', pincode: '800001' },
      { name: 'Purnia', pincode: '854301' },
    ],
  },
  {
    name: 'Chhattisgarh',
    type: 'State',
    pinRange: '490–497',
    cities: [
      { name: 'Ambikapur', pincode: '497001' },
      { name: 'Bhilai', pincode: '490001' },
      { name: 'Bilaspur', pincode: '495001' },
      { name: 'Durg', pincode: '491001' },
      { name: 'Jagdalpur', pincode: '494001' },
      { name: 'Korba', pincode: '495677' },
      { name: 'Raipur', pincode: '492001' },
    ],
  },
  {
    name: 'Goa',
    type: 'State',
    pinRange: '403',
    cities: [
      { name: 'Mapusa', pincode: '403507' },
      { name: 'Margao', pincode: '403601' },
      { name: 'Panaji', pincode: '403001' },
      { name: 'Ponda', pincode: '403401' },
      { name: 'Vasco da Gama', pincode: '403802' },
    ],
  },
  {
    name: 'Gujarat',
    type: 'State',
    pinRange: '360–396',
    cities: [
      { name: 'Ahmedabad', pincode: '380001' },
      { name: 'Anand', pincode: '388001' },
      { name: 'Bhavnagar', pincode: '364001' },
      { name: 'Gandhinagar', pincode: '382010' },
      { name: 'Jamnagar', pincode: '361001' },
      { name: 'Rajkot', pincode: '360001' },
      { name: 'Surat', pincode: '395003' },
      { name: 'Vadodara', pincode: '390001' },
    ],
  },
  {
    name: 'Haryana',
    type: 'State',
    pinRange: '121–136',
    cities: [
      { name: 'Ambala', pincode: '133001' },
      { name: 'Faridabad', pincode: '121001' },
      { name: 'Gurugram', pincode: '122001' },
      { name: 'Hisar', pincode: '125001' },
      { name: 'Karnal', pincode: '132001' },
      { name: 'Kurukshetra', pincode: '136118' },
      { name: 'Panipat', pincode: '132103' },
      { name: 'Rohtak', pincode: '124001' },
      { name: 'Sonipat', pincode: '131001' },
    ],
  },
  {
    name: 'Himachal Pradesh',
    type: 'State',
    pinRange: '171–177',
    cities: [
      { name: 'Dharamshala', pincode: '176215' },
      { name: 'Hamirpur', pincode: '177001' },
      { name: 'Kullu', pincode: '175101' },
      { name: 'Manali', pincode: '175131' },
      { name: 'Mandi', pincode: '175001' },
      { name: 'Shimla', pincode: '171001' },
      { name: 'Solan', pincode: '173212' },
    ],
  },
  {
    name: 'Jharkhand',
    type: 'State',
    pinRange: '814–835',
    cities: [
      { name: 'Bokaro', pincode: '827001' },
      { name: 'Deoghar', pincode: '814112' },
      { name: 'Dhanbad', pincode: '826001' },
      { name: 'Hazaribagh', pincode: '825301' },
      { name: 'Jamshedpur', pincode: '831001' },
      { name: 'Ranchi', pincode: '834001' },
    ],
  },
  {
    name: 'Karnataka',
    type: 'State',
    pinRange: '560–591',
    cities: [
      { name: 'Belagavi', pincode: '590001' },
      { name: 'Bengaluru', pincode: '560001' },
      { name: 'Dharwad', pincode: '580001' },
      { name: 'Hubballi', pincode: '580020' },
      { name: 'Kalaburagi', pincode: '585101' },
      { name: 'Mangaluru', pincode: '575001' },
      { name: 'Manipal', pincode: '576104' },
      { name: 'Mysuru', pincode: '570001' },
      { name: 'Shivamogga', pincode: '577201' },
      { name: 'Tumakuru', pincode: '572101' },
      { name: 'Udupi', pincode: '576101' },
    ],
  },
  {
    name: 'Kerala',
    type: 'State',
    pinRange: '670–695',
    cities: [
      { name: 'Alappuzha', pincode: '688001' },
      { name: 'Kannur', pincode: '670001' },
      { name: 'Kochi', pincode: '682001' },
      { name: 'Kollam', pincode: '691001' },
      { name: 'Kottayam', pincode: '686001' },
      { name: 'Kozhikode', pincode: '673001' },
      { name: 'Palakkad', pincode: '678001' },
      { name: 'Thiruvananthapuram', pincode: '695001' },
      { name: 'Thrissur', pincode: '680001' },
    ],
  },
  {
    name: 'Madhya Pradesh',
    type: 'State',
    pinRange: '450–488',
    cities: [
      { name: 'Bhopal', pincode: '462001' },
      { name: 'Gwalior', pincode: '474001' },
      { name: 'Indore', pincode: '452001' },
      { name: 'Jabalpur', pincode: '482001' },
      { name: 'Rewa', pincode: '486001' },
      { name: 'Sagar', pincode: '470001' },
      { name: 'Satna', pincode: '485001' },
      { name: 'Ujjain', pincode: '456001' },
    ],
  },
  {
    name: 'Maharashtra',
    type: 'State',
    pinRange: '400–445',
    cities: [
      { name: 'Amravati', pincode: '444601' },
      { name: 'Chhatrapati Sambhajinagar', pincode: '431001' },
      { name: 'Jalgaon', pincode: '425001' },
      { name: 'Kolhapur', pincode: '416001' },
      { name: 'Mumbai', pincode: '400001' },
      { name: 'Nagpur', pincode: '440001' },
      { name: 'Nashik', pincode: '422001' },
      { name: 'Navi Mumbai', pincode: '400703' },
      { name: 'Pune', pincode: '411001' },
      { name: 'Sangli', pincode: '416416' },
      { name: 'Solapur', pincode: '413001' },
      { name: 'Thane', pincode: '400601' },
    ],
  },
  {
    name: 'Manipur',
    type: 'State',
    pinRange: '795',
    cities: [
      { name: 'Bishnupur', pincode: '795126' },
      { name: 'Churachandpur', pincode: '795128' },
      { name: 'Imphal', pincode: '795001' },
      { name: 'Thoubal', pincode: '795138' },
    ],
  },
  {
    name: 'Meghalaya',
    type: 'State',
    pinRange: '793–794',
    cities: [
      { name: 'Jowai', pincode: '793150' },
      { name: 'Nongpoh', pincode: '793102' },
      { name: 'Shillong', pincode: '793001' },
      { name: 'Tura', pincode: '794001' },
    ],
  },
  {
    name: 'Mizoram',
    type: 'State',
    pinRange: '796',
    cities: [
      { name: 'Aizawl', pincode: '796001' },
      { name: 'Champhai', pincode: '796321' },
      { name: 'Lunglei', pincode: '796701' },
      { name: 'Serchhip', pincode: '796181' },
    ],
  },
  {
    name: 'Nagaland',
    type: 'State',
    pinRange: '797–798',
    cities: [
      { name: 'Dimapur', pincode: '797112' },
      { name: 'Kohima', pincode: '797001' },
      { name: 'Mokokchung', pincode: '798601' },
      { name: 'Tuensang', pincode: '798612' },
    ],
  },
  {
    name: 'Odisha',
    type: 'State',
    pinRange: '751–770',
    cities: [
      { name: 'Balasore', pincode: '756001' },
      { name: 'Berhampur', pincode: '760001' },
      { name: 'Bhubaneswar', pincode: '751001' },
      { name: 'Cuttack', pincode: '753001' },
      { name: 'Puri', pincode: '752001' },
      { name: 'Rourkela', pincode: '769001' },
      { name: 'Sambalpur', pincode: '768001' },
    ],
  },
  {
    name: 'Punjab',
    type: 'State',
    pinRange: '140–160',
    cities: [
      { name: 'Amritsar', pincode: '143001' },
      { name: 'Bathinda', pincode: '151001' },
      { name: 'Jalandhar', pincode: '144001' },
      { name: 'Ludhiana', pincode: '141001' },
      { name: 'Mohali', pincode: '160055' },
      { name: 'Pathankot', pincode: '145001' },
      { name: 'Patiala', pincode: '147001' },
      { name: 'Phagwara', pincode: '144401' },
    ],
  },
  {
    name: 'Rajasthan',
    type: 'State',
    pinRange: '301–345',
    cities: [
      { name: 'Ajmer', pincode: '305001' },
      { name: 'Alwar', pincode: '301001' },
      { name: 'Bikaner', pincode: '334001' },
      { name: 'Jaipur', pincode: '302001' },
      { name: 'Jodhpur', pincode: '342001' },
      { name: 'Kota', pincode: '324001' },
      { name: 'Pilani', pincode: '333031' },
      { name: 'Sikar', pincode: '332001' },
      { name: 'Udaipur', pincode: '313001' },
    ],
  },
  {
    name: 'Sikkim',
    type: 'State',
    pinRange: '737',
    cities: [
      { name: 'Gangtok', pincode: '737101' },
      { name: 'Gyalshing', pincode: '737111' },
      { name: 'Mangan', pincode: '737116' },
      { name: 'Namchi', pincode: '737126' },
    ],
  },
  {
    name: 'Tamil Nadu',
    type: 'State',
    pinRange: '600–643',
    cities: [
      { name: 'Chennai', pincode: '600001' },
      { name: 'Coimbatore', pincode: '641001' },
      { name: 'Erode', pincode: '638001' },
      { name: 'Madurai', pincode: '625001' },
      { name: 'Salem', pincode: '636001' },
      { name: 'Thanjavur', pincode: '613001' },
      { name: 'Tiruchirappalli', pincode: '620001' },
      { name: 'Tirunelveli', pincode: '627001' },
      { name: 'Vellore', pincode: '632001' },
    ],
  },
  {
    name: 'Telangana',
    type: 'State',
    pinRange: '500–509',
    cities: [
      { name: 'Hyderabad', pincode: '500001' },
      { name: 'Karimnagar', pincode: '505001' },
      { name: 'Khammam', pincode: '507001' },
      { name: 'Mahbubnagar', pincode: '509001' },
      { name: 'Nizamabad', pincode: '503001' },
      { name: 'Secunderabad', pincode: '500003' },
      { name: 'Warangal', pincode: '506002' },
    ],
  },
  {
    name: 'Tripura',
    type: 'State',
    pinRange: '799',
    cities: [
      { name: 'Agartala', pincode: '799001' },
      { name: 'Dharmanagar', pincode: '799250' },
      { name: 'Kailashahar', pincode: '799277' },
      { name: 'Udaipur', pincode: '799120' },
    ],
  },
  {
    name: 'Uttar Pradesh',
    type: 'State',
    pinRange: '201–285',
    cities: [
      { name: 'Agra', pincode: '282001' },
      { name: 'Aligarh', pincode: '202001' },
      { name: 'Ayodhya', pincode: '224001' },
      { name: 'Bareilly', pincode: '243001' },
      { name: 'Ghaziabad', pincode: '201001' },
      { name: 'Gorakhpur', pincode: '273001' },
      { name: 'Greater Noida', pincode: '201306' },
      { name: 'Jhansi', pincode: '284001' },
      { name: 'Kanpur', pincode: '208001' },
      { name: 'Lucknow', pincode: '226001' },
      { name: 'Mathura', pincode: '281001' },
      { name: 'Meerut', pincode: '250001' },
      { name: 'Moradabad', pincode: '244001' },
      { name: 'Noida', pincode: '201301' },
      { name: 'Prayagraj', pincode: '211001' },
      { name: 'Varanasi', pincode: '221001' },
    ],
  },
  {
    name: 'Uttarakhand',
    type: 'State',
    pinRange: '244–263',
    cities: [
      { name: 'Almora', pincode: '263601' },
      { name: 'Dehradun', pincode: '248001' },
      { name: 'Haldwani', pincode: '263139' },
      { name: 'Haridwar', pincode: '249401' },
      { name: 'Nainital', pincode: '263001' },
      { name: 'Rishikesh', pincode: '249201' },
      { name: 'Roorkee', pincode: '247667' },
      { name: 'Rudrapur', pincode: '263153' },
    ],
  },
  {
    name: 'West Bengal',
    type: 'State',
    pinRange: '700–743',
    cities: [
      { name: 'Asansol', pincode: '713301' },
      { name: 'Bardhaman', pincode: '713101' },
      { name: 'Durgapur', pincode: '713201' },
      { name: 'Howrah', pincode: '711101' },
      { name: 'Kalyani', pincode: '741235' },
      { name: 'Kharagpur', pincode: '721301' },
      { name: 'Kolkata', pincode: '700001' },
      { name: 'Krishnanagar', pincode: '741101' },
      { name: 'Siliguri', pincode: '734001' },
    ],
  },
  {
    name: 'Andaman and Nicobar Islands',
    type: 'UT',
    pinRange: '744',
    cities: [
      { name: 'Car Nicobar', pincode: '744301' },
      { name: 'Diglipur', pincode: '744202' },
      { name: 'Mayabunder', pincode: '744204' },
      { name: 'Port Blair', pincode: '744101' },
    ],
  },
  {
    name: 'Chandigarh',
    type: 'UT',
    pinRange: '160',
    cities: [{ name: 'Chandigarh', pincode: '160017' }],
  },
  {
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    type: 'UT',
    pinRange: '396',
    cities: [
      { name: 'Daman', pincode: '396210' },
      { name: 'Diu', pincode: '396520' },
      { name: 'Silvassa', pincode: '396230' },
    ],
  },
  {
    name: 'Delhi',
    type: 'UT',
    pinRange: '110',
    cities: [
      { name: 'Dwarka', pincode: '110075' },
      { name: 'New Delhi', pincode: '110001' },
      { name: 'North Delhi (DU North Campus)', pincode: '110007' },
      { name: 'Old Delhi', pincode: '110006' },
      { name: 'Rohini', pincode: '110085' },
      { name: 'South Delhi', pincode: '110016' },
    ],
  },
  {
    name: 'Jammu and Kashmir',
    type: 'UT',
    pinRange: '180–194',
    cities: [
      { name: 'Anantnag', pincode: '192101' },
      { name: 'Baramulla', pincode: '193101' },
      { name: 'Jammu', pincode: '180001' },
      { name: 'Katra', pincode: '182301' },
      { name: 'Srinagar', pincode: '190001' },
      { name: 'Udhampur', pincode: '182101' },
    ],
  },
  {
    name: 'Ladakh',
    type: 'UT',
    pinRange: '194',
    cities: [
      { name: 'Kargil', pincode: '194103' },
      { name: 'Leh', pincode: '194101' },
    ],
  },
  {
    name: 'Lakshadweep',
    type: 'UT',
    pinRange: '682',
    cities: [
      { name: 'Agatti', pincode: '682553' },
      { name: 'Kavaratti', pincode: '682555' },
      { name: 'Minicoy', pincode: '682559' },
    ],
  },
  {
    name: 'Puducherry',
    type: 'UT',
    pinRange: '533, 605, 609, 673',
    cities: [
      { name: 'Karaikal', pincode: '609602' },
      { name: 'Mahe', pincode: '673310' },
      { name: 'Puducherry', pincode: '605001' },
      { name: 'Yanam', pincode: '533464' },
    ],
  },
];

export const INDIA_STATES_ONLY = INDIA_STATES_AND_UTS.filter((item) => item.type === 'State');
export const INDIA_UTS_ONLY = INDIA_STATES_AND_UTS.filter((item) => item.type === 'UT');

export function getCitiesForState(stateName) {
  if (!stateName) {
    return INDIA_STATES_AND_UTS.flatMap((s) =>
      s.cities.map((c) => ({ ...c, state: s.name }))
    ).sort((a, b) => a.name.localeCompare(b.name));
  }
  const found = INDIA_STATES_AND_UTS.find(
    (s) => s.name.toLowerCase() === String(stateName).trim().toLowerCase()
  );
  if (!found) return [];
  return found.cities.map((c) => ({ ...c, state: found.name }));
}

export function findCityByName(stateName, cityName) {
  const list = getCitiesForState(stateName);
  const needle = String(cityName || '').trim().toLowerCase();
  if (!needle) return null;
  return list.find((c) => c.name.toLowerCase() === needle) || null;
}

export function findLocationByPincode(rawPin) {
  const pin = String(rawPin || '').replace(/\D/g, '');
  if (pin.length < 3) return null;

  for (const state of INDIA_STATES_AND_UTS) {
    const exact = state.cities.find((c) => c.pincode === pin);
    if (exact) {
      return { state: state.name, city: exact.name, pincode: exact.pincode, exact: true };
    }
  }

  for (const state of INDIA_STATES_AND_UTS) {
    const prefix = state.cities.find((c) => c.pincode.startsWith(pin.slice(0, 3)));
    if (prefix) {
      return { state: state.name, city: prefix.name, pincode: prefix.pincode, exact: false };
    }
  }
  return null;
}
