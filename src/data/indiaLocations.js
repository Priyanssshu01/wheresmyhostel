/**
 * Complete catalog of all 28 States and 8 Union Territories of India (36 total),
 * their administrative districts, and major student/city hubs with primary HPO 6-digit PIN codes.
 * Owners and students can also enter any custom 6-digit Indian PIN code or locality.
 */

export const INDIA_STATES_AND_UTS = [
  {
    name: 'Andhra Pradesh',
    type: 'State',
    districts: [
      'Alluri Sitharama Raju', 'Anakapalli', 'Anantapur', 'Annamayya', 'Bapatla', 'Chittoor',
      'Dr. B.R. Ambedkar Konaseema', 'East Godavari', 'Eluru', 'Guntur', 'Kakinada', 'Krishna',
      'Kurnool', 'Nandyal', 'NTR', 'Palnadu', 'Parvathipuram Manyam', 'Prakasam', 'Srikakulam',
      'Sri Potti Sriramulu Nellore', 'Sri Sathya Sai', 'Tirupati', 'Visakhapatnam', 'Vizianagaram',
      'West Godavari', 'YSR Kadapa',
    ],
    cities: [
      { name: 'Amaravati', district: 'Guntur', pincode: '522020' },
      { name: 'Anantapur', district: 'Anantapur', pincode: '515001' },
      { name: 'Eluru', district: 'Eluru', pincode: '534001' },
      { name: 'Guntur', district: 'Guntur', pincode: '522001' },
      { name: 'Kadapa', district: 'YSR Kadapa', pincode: '516001' },
      { name: 'Kakinada', district: 'Kakinada', pincode: '533001' },
      { name: 'Kurnool', district: 'Kurnool', pincode: '518001' },
      { name: 'Nellore', district: 'Sri Potti Sriramulu Nellore', pincode: '524001' },
      { name: 'Ongole', district: 'Prakasam', pincode: '523001' },
      { name: 'Rajahmundry', district: 'East Godavari', pincode: '533101' },
      { name: 'Tirupati', district: 'Tirupati', pincode: '517501' },
      { name: 'Vijayawada', district: 'NTR', pincode: '520001' },
      { name: 'Visakhapatnam', district: 'Visakhapatnam', pincode: '530001' },
      { name: 'Vizianagaram', district: 'Vizianagaram', pincode: '535001' },
    ],
  },
  {
    name: 'Arunachal Pradesh',
    type: 'State',
    districts: [
      'Anjaw', 'Bichom', 'Changlang', 'Dibang Valley', 'East Kameng', 'East Siang',
      'Itanagar Capital Complex', 'Kamle', 'Keyi Panyor', 'Kra Daadi', 'Kurung Kumey', 'Lepa Rada',
      'Lohit', 'Longding', 'Lower Dibang Valley', 'Lower Siang', 'Lower Subansiri', 'Namsai',
      'Pakke Kessang', 'Papum Pare', 'Shi Yomi', 'Siang', 'Tawang', 'Tirap', 'Upper Siang',
      'Upper Subansiri', 'West Kameng', 'West Siang',
    ],
    cities: [
      { name: 'Itanagar', district: 'Itanagar Capital Complex', pincode: '791111' },
      { name: 'Naharlagun', district: 'Papum Pare', pincode: '791110' },
      { name: 'Pasighat', district: 'East Siang', pincode: '791102' },
      { name: 'Tawang', district: 'Tawang', pincode: '790104' },
      { name: 'Ziro', district: 'Lower Subansiri', pincode: '791120' },
    ],
  },
  {
    name: 'Assam',
    type: 'State',
    districts: [
      'Bajali', 'Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar', 'Charaideo', 'Chirang',
      'Darrang', 'Dhemaji', 'Dhubri', 'Dibrugarh', 'Dima Hasao', 'Goalpara', 'Golaghat',
      'Hailakandi', 'Hojai', 'Jorhat', 'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong',
      'Karimganj', 'Kokrajhar', 'Lakhimpur', 'Majuli', 'Morigaon', 'Nagaon', 'Nalbari',
      'Sivasagar', 'Sonitpur', 'South Salmara-Mankachar', 'Tamulpur', 'Tinsukia', 'Udalguri',
      'West Karbi Anglong',
    ],
    cities: [
      { name: 'Dibrugarh', district: 'Dibrugarh', pincode: '786001' },
      { name: 'Dispur', district: 'Kamrup Metropolitan', pincode: '781006' },
      { name: 'Guwahati', district: 'Kamrup Metropolitan', pincode: '781001' },
      { name: 'Jorhat', district: 'Jorhat', pincode: '785001' },
      { name: 'Nagaon', district: 'Nagaon', pincode: '782001' },
      { name: 'Silchar', district: 'Cachar', pincode: '788001' },
      { name: 'Tezpur', district: 'Sonitpur', pincode: '784001' },
      { name: 'Tinsukia', district: 'Tinsukia', pincode: '786125' },
    ],
  },
  {
    name: 'Bihar',
    type: 'State',
    districts: [
      'Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur', 'Bhojpur', 'Buxar',
      'Darbhanga', 'East Champaran', 'Gaya', 'Gopalganj', 'Jamui', 'Jehanabad', 'Kaimur',
      'Katihar', 'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani', 'Munger',
      'Muzaffarpur', 'Nalanda', 'Nawada', 'Patna', 'Purnia', 'Rohtas', 'Saharsa', 'Samastipur',
      'Saran', 'Sheikhpura', 'Sheohar', 'Sitamarhi', 'Siwan', 'Supaul', 'Vaishali',
      'West Champaran',
    ],
    cities: [
      { name: 'Arrah', district: 'Bhojpur', pincode: '802301' },
      { name: 'Begusarai', district: 'Begusarai', pincode: '851101' },
      { name: 'Bhagalpur', district: 'Bhagalpur', pincode: '812001' },
      { name: 'Darbhanga', district: 'Darbhanga', pincode: '846004' },
      { name: 'Gaya', district: 'Gaya', pincode: '823001' },
      { name: 'Muzaffarpur', district: 'Muzaffarpur', pincode: '842001' },
      { name: 'Patna', district: 'Patna', pincode: '800001' },
      { name: 'Purnia', district: 'Purnia', pincode: '854301' },
    ],
  },
  {
    name: 'Chhattisgarh',
    type: 'State',
    districts: [
      'Balod', 'Balodabazar-Bhatapara', 'Balrampur-Ramanujganj', 'Bastar', 'Bemetara', 'Bijapur',
      'Bilaspur', 'Dantewada', 'Dhamtari', 'Durg', 'Gariyaband', 'Gaurela-Pendra-Marwahi',
      'Janjgir-Champa', 'Jashpur', 'Kabeerdham', 'Kanker', 'Khairagarh-Chhuikhadan-Gandai',
      'Kondagaon', 'Korba', 'Koriya', 'Mahasamund', 'Manendragarh-Chirmiri-Bharatpur',
      'Mohla-Manpur-Ambagarh Chouki', 'Mungeli', 'Narayanpur', 'Raigarh', 'Raipur', 'Rajnandgaon',
      'Sakti', 'Sarangarh-Bilaigarh', 'Sukma', 'Surajpur', 'Surguja',
    ],
    cities: [
      { name: 'Ambikapur', district: 'Surguja', pincode: '497001' },
      { name: 'Bhilai', district: 'Durg', pincode: '490001' },
      { name: 'Bilaspur', district: 'Bilaspur', pincode: '495001' },
      { name: 'Durg', district: 'Durg', pincode: '491001' },
      { name: 'Jagdalpur', district: 'Bastar', pincode: '494001' },
      { name: 'Korba', district: 'Korba', pincode: '495677' },
      { name: 'Raipur', district: 'Raipur', pincode: '492001' },
    ],
  },
  {
    name: 'Goa',
    type: 'State',
    districts: ['North Goa', 'South Goa'],
    cities: [
      { name: 'Mapusa', district: 'North Goa', pincode: '403507' },
      { name: 'Margao', district: 'South Goa', pincode: '403601' },
      { name: 'Panaji', district: 'North Goa', pincode: '403001' },
      { name: 'Ponda', district: 'North Goa', pincode: '403401' },
      { name: 'Vasco da Gama', district: 'South Goa', pincode: '403802' },
    ],
  },
  {
    name: 'Gujarat',
    type: 'State',
    districts: [
      'Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch', 'Bhavnagar', 'Botad',
      'Chhotaudepur', 'Dahod', 'Dangs', 'Devbhoomi Dwarka', 'Gandhinagar', 'Gir Somnath',
      'Jamnagar', 'Junagadh', 'Kheda', 'Kutch', 'Mahisagar', 'Mehsana', 'Morbi', 'Narmada',
      'Navsari', 'Panchmahal', 'Patan', 'Porbandar', 'Rajkot', 'Sabarkantha', 'Surat',
      'Surendranagar', 'Tapi', 'Vadodara', 'Valsad',
    ],
    cities: [
      { name: 'Ahmedabad', district: 'Ahmedabad', pincode: '380001' },
      { name: 'Anand', district: 'Anand', pincode: '388001' },
      { name: 'Bhavnagar', district: 'Bhavnagar', pincode: '364001' },
      { name: 'Gandhinagar', district: 'Gandhinagar', pincode: '382010' },
      { name: 'Jamnagar', district: 'Jamnagar', pincode: '361001' },
      { name: 'Rajkot', district: 'Rajkot', pincode: '360001' },
      { name: 'Surat', district: 'Surat', pincode: '395003' },
      { name: 'Vadodara', district: 'Vadodara', pincode: '390001' },
    ],
  },
  {
    name: 'Haryana',
    type: 'State',
    districts: [
      'Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad', 'Gurugram', 'Hisar',
      'Jhajjar', 'Jind', 'Kaithal', 'Karnal', 'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal',
      'Panchkula', 'Panipat', 'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar',
    ],
    cities: [
      { name: 'Ambala', district: 'Ambala', pincode: '133001' },
      { name: 'Faridabad', district: 'Faridabad', pincode: '121001' },
      { name: 'Gurugram', district: 'Gurugram', pincode: '122001' },
      { name: 'Hisar', district: 'Hisar', pincode: '125001' },
      { name: 'Karnal', district: 'Karnal', pincode: '132001' },
      { name: 'Kurukshetra', district: 'Kurukshetra', pincode: '136118' },
      { name: 'Panipat', district: 'Panipat', pincode: '132103' },
      { name: 'Rohtak', district: 'Rohtak', pincode: '124001' },
      { name: 'Sonipat', district: 'Sonipat', pincode: '131001' },
    ],
  },
  {
    name: 'Himachal Pradesh',
    type: 'State',
    districts: [
      'Bilaspur', 'Chamba', 'Hamirpur', 'Kangra', 'Kinnaur', 'Kullu', 'Lahaul and Spiti',
      'Mandi', 'Shimla', 'Sirmaur', 'Solan', 'Una',
    ],
    cities: [
      { name: 'Dharamshala', district: 'Kangra', pincode: '176215' },
      { name: 'Hamirpur', district: 'Hamirpur', pincode: '177001' },
      { name: 'Kullu', district: 'Kullu', pincode: '175101' },
      { name: 'Manali', district: 'Kullu', pincode: '175131' },
      { name: 'Mandi', district: 'Mandi', pincode: '175001' },
      { name: 'Shimla', district: 'Shimla', pincode: '171001' },
      { name: 'Solan', district: 'Solan', pincode: '173212' },
    ],
  },
  {
    name: 'Jharkhand',
    type: 'State',
    districts: [
      'Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum', 'Garhwa', 'Giridih',
      'Godda', 'Gumla', 'Hazaribagh', 'Jamtara', 'Khunti', 'Koderma', 'Latehar', 'Lohardaga',
      'Pakur', 'Palamu', 'Ramgarh', 'Ranchi', 'Sahebganj', 'Saraikela Kharsawan', 'Simdega',
      'West Singhbhum',
    ],
    cities: [
      { name: 'Bokaro', district: 'Bokaro', pincode: '827001' },
      { name: 'Deoghar', district: 'Deoghar', pincode: '814112' },
      { name: 'Dhanbad', district: 'Dhanbad', pincode: '826001' },
      { name: 'Hazaribagh', district: 'Hazaribagh', pincode: '825301' },
      { name: 'Jamshedpur', district: 'East Singhbhum', pincode: '831001' },
      { name: 'Ranchi', district: 'Ranchi', pincode: '834001' },
    ],
  },
  {
    name: 'Karnataka',
    type: 'State',
    districts: [
      'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban', 'Bidar',
      'Chamarajanagar', 'Chikkaballapur', 'Chikkamagaluru', 'Chitradurga', 'Dakshina Kannada',
      'Davanagere', 'Dharwad', 'Gadag', 'Hassan', 'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar',
      'Koppal', 'Mandya', 'Mysuru', 'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi',
      'Uttara Kannada', 'Vijayanagara', 'Vijayapura', 'Yadgir',
    ],
    cities: [
      { name: 'Belagavi', district: 'Belagavi', pincode: '590001' },
      { name: 'Bengaluru', district: 'Bengaluru Urban', pincode: '560001' },
      { name: 'Dharwad', district: 'Dharwad', pincode: '580001' },
      { name: 'Hubballi', district: 'Dharwad', pincode: '580020' },
      { name: 'Kalaburagi', district: 'Kalaburagi', pincode: '585101' },
      { name: 'Mangaluru', district: 'Dakshina Kannada', pincode: '575001' },
      { name: 'Manipal', district: 'Udupi', pincode: '576104' },
      { name: 'Mysuru', district: 'Mysuru', pincode: '570001' },
      { name: 'Shivamogga', district: 'Shivamogga', pincode: '577201' },
      { name: 'Tumakuru', district: 'Tumakuru', pincode: '572101' },
      { name: 'Udupi', district: 'Udupi', pincode: '576101' },
    ],
  },
  {
    name: 'Kerala',
    type: 'State',
    districts: [
      'Alappuzha', 'Ernakulam', 'Idukki', 'Kannur', 'Kasaragod', 'Kollam', 'Kottayam',
      'Kozhikode', 'Malappuram', 'Palakkad', 'Pathanamthitta', 'Thiruvananthapuram', 'Thrissur',
      'Wayanad',
    ],
    cities: [
      { name: 'Alappuzha', district: 'Alappuzha', pincode: '688001' },
      { name: 'Kannur', district: 'Kannur', pincode: '670001' },
      { name: 'Kochi', district: 'Ernakulam', pincode: '682001' },
      { name: 'Kollam', district: 'Kollam', pincode: '691001' },
      { name: 'Kottayam', district: 'Kottayam', pincode: '686001' },
      { name: 'Kozhikode', district: 'Kozhikode', pincode: '673001' },
      { name: 'Palakkad', district: 'Palakkad', pincode: '678001' },
      { name: 'Thiruvananthapuram', district: 'Thiruvananthapuram', pincode: '695001' },
      { name: 'Thrissur', district: 'Thrissur', pincode: '680001' },
    ],
  },
  {
    name: 'Madhya Pradesh',
    type: 'State',
    districts: [
      'Agar-Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind',
      'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar',
      'Dindori', 'Guna', 'Gwalior', 'Harda', 'Indore', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa',
      'Khargone', 'Maihar', 'Mandla', 'Mandsaur', 'Mauganj', 'Morena', 'Narmadapuram',
      'Narsinghpur', 'Neemuch', 'Niwari', 'Pandhurna', 'Panna', 'Raisen', 'Rajgarh', 'Ratlam',
      'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri',
      'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha',
    ],
    cities: [
      { name: 'Bhopal', district: 'Bhopal', pincode: '462001' },
      { name: 'Gwalior', district: 'Gwalior', pincode: '474001' },
      { name: 'Indore', district: 'Indore', pincode: '452001' },
      { name: 'Jabalpur', district: 'Jabalpur', pincode: '482001' },
      { name: 'Rewa', district: 'Rewa', pincode: '486001' },
      { name: 'Sagar', district: 'Sagar', pincode: '470001' },
      { name: 'Satna', district: 'Satna', pincode: '485001' },
      { name: 'Ujjain', district: 'Ujjain', pincode: '456001' },
    ],
  },
  {
    name: 'Maharashtra',
    type: 'State',
    districts: [
      'Ahilyanagar (Ahmednagar)', 'Akola', 'Amravati', 'Beed', 'Bhandara', 'Buldhana',
      'Chandrapur', 'Chhatrapati Sambhajinagar', 'Dharashiv', 'Dhule', 'Gadchiroli', 'Gondia',
      'Hingoli', 'Jalgaon', 'Jalna', 'Kolhapur', 'Latur', 'Mumbai City', 'Mumbai Suburban',
      'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Palghar', 'Parbhani', 'Pune', 'Raigad',
      'Ratnagiri', 'Sangli', 'Satara', 'Sindhudurg', 'Solapur', 'Thane', 'Wardha', 'Washim',
      'Yavatmal',
    ],
    cities: [
      { name: 'Amravati', district: 'Amravati', pincode: '444601' },
      { name: 'Chhatrapati Sambhajinagar', district: 'Chhatrapati Sambhajinagar', pincode: '431001' },
      { name: 'Jalgaon', district: 'Jalgaon', pincode: '425001' },
      { name: 'Kolhapur', district: 'Kolhapur', pincode: '416001' },
      { name: 'Mumbai', district: 'Mumbai City', pincode: '400001' },
      { name: 'Nagpur', district: 'Nagpur', pincode: '440001' },
      { name: 'Nashik', district: 'Nashik', pincode: '422001' },
      { name: 'Navi Mumbai', district: 'Thane', pincode: '400703' },
      { name: 'Pune', district: 'Pune', pincode: '411001' },
      { name: 'Sangli', district: 'Sangli', pincode: '416416' },
      { name: 'Solapur', district: 'Solapur', pincode: '413001' },
      { name: 'Thane', district: 'Thane', pincode: '400601' },
    ],
  },
  {
    name: 'Manipur',
    type: 'State',
    districts: [
      'Bishnupur', 'Chandel', 'Churachandpur', 'Imphal East', 'Imphal West', 'Jiribam', 'Kakching',
      'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl', 'Senapati', 'Tamenglong', 'Tengnoupal',
      'Thoubal', 'Ukhrul',
    ],
    cities: [
      { name: 'Bishnupur', district: 'Bishnupur', pincode: '795126' },
      { name: 'Churachandpur', district: 'Churachandpur', pincode: '795128' },
      { name: 'Imphal', district: 'Imphal West', pincode: '795001' },
      { name: 'Thoubal', district: 'Thoubal', pincode: '795138' },
    ],
  },
  {
    name: 'Meghalaya',
    type: 'State',
    districts: [
      'East Garo Hills', 'East Jaintia Hills', 'East Khasi Hills', 'Eastern West Khasi Hills',
      'North Garo Hills', 'Ri-Bhoi', 'South Garo Hills', 'South West Garo Hills',
      'South West Khasi Hills', 'West Garo Hills', 'West Jaintia Hills', 'West Khasi Hills',
    ],
    cities: [
      { name: 'Jowai', district: 'West Jaintia Hills', pincode: '793150' },
      { name: 'Nongpoh', district: 'Ri-Bhoi', pincode: '793102' },
      { name: 'Shillong', district: 'East Khasi Hills', pincode: '793001' },
      { name: 'Tura', district: 'West Garo Hills', pincode: '794001' },
    ],
  },
  {
    name: 'Mizoram',
    type: 'State',
    districts: [
      'Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib', 'Lawngtlai', 'Lunglei', 'Mamit',
      'Saiha', 'Saitual', 'Serchhip',
    ],
    cities: [
      { name: 'Aizawl', district: 'Aizawl', pincode: '796001' },
      { name: 'Champhai', district: 'Champhai', pincode: '796321' },
      { name: 'Lunglei', district: 'Lunglei', pincode: '796701' },
      { name: 'Serchhip', district: 'Serchhip', pincode: '796181' },
    ],
  },
  {
    name: 'Nagaland',
    type: 'State',
    districts: [
      'Chümoukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng', 'Meluri', 'Mokokchung', 'Mon',
      'Niuland', 'Noklak', 'Peren', 'Phek', 'Shamator', 'Tseminyü', 'Tuensang', 'Wokha',
    ],
    cities: [
      { name: 'Dimapur', district: 'Dimapur', pincode: '797112' },
      { name: 'Kohima', district: 'Kohima', pincode: '797001' },
      { name: 'Mokokchung', district: 'Mokokchung', pincode: '798601' },
      { name: 'Tuensang', district: 'Tuensang', pincode: '798612' },
    ],
  },
  {
    name: 'Odisha',
    type: 'State',
    districts: [
      'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh', 'Cuttack', 'Deogarh',
      'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kalahandi',
      'Kandhamal', 'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri', 'Mayurbhanj',
      'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur',
      'Sundargarh',
    ],
    cities: [
      { name: 'Balasore', district: 'Balasore', pincode: '756001' },
      { name: 'Berhampur', district: 'Ganjam', pincode: '760001' },
      { name: 'Bhubaneswar', district: 'Khordha', pincode: '751001' },
      { name: 'Cuttack', district: 'Cuttack', pincode: '753001' },
      { name: 'Puri', district: 'Puri', pincode: '752001' },
      { name: 'Rourkela', district: 'Sundargarh', pincode: '769001' },
      { name: 'Sambalpur', district: 'Sambalpur', pincode: '768001' },
    ],
  },
  {
    name: 'Punjab',
    type: 'State',
    districts: [
      'Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Ferozepur',
      'Gurdaspur', 'Hoshiarpur', 'Jalandhar', 'Kapurthala', 'Ludhiana', 'Malerkotla', 'Mansa',
      'Moga', 'Pathankot', 'Patiala', 'Rupnagar', 'Sahibzada Ajit Singh Nagar (Mohali)', 'Sangrur',
      'Shahid Bhagat Singh Nagar', 'Sri Muktsar Sahib', 'Tarn Taran',
    ],
    cities: [
      { name: 'Amritsar', district: 'Amritsar', pincode: '143001' },
      { name: 'Bathinda', district: 'Bathinda', pincode: '151001' },
      { name: 'Jalandhar', district: 'Jalandhar', pincode: '144001' },
      { name: 'Ludhiana', district: 'Ludhiana', pincode: '141001' },
      { name: 'Mohali', district: 'Sahibzada Ajit Singh Nagar (Mohali)', pincode: '160055' },
      { name: 'Pathankot', district: 'Pathankot', pincode: '145001' },
      { name: 'Patiala', district: 'Patiala', pincode: '147001' },
      { name: 'Phagwara', district: 'Kapurthala', pincode: '144401' },
    ],
  },
  {
    name: 'Rajasthan',
    type: 'State',
    districts: [
      'Ajmer', 'Alwar', 'Anupgarh', 'Balotra', 'Banswara', 'Baran', 'Barmer', 'Beawar',
      'Bharatpur', 'Bhilwara', 'Bikaner', 'Bundi', 'Chittorgarh', 'Churu', 'Dausa', 'Deeg',
      'Dholpur', 'Didwana-Kuchaman', 'Dudu', 'Dungarpur', 'Gangapur City', 'Hanumangarh', 'Jaipur',
      'Jaipur Gramin', 'Jaisalmer', 'Jalore', 'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Jodhpur Gramin',
      'Karauli', 'Kekri', 'Khairthal-Tijara', 'Kota', 'Kotputli-Behror', 'Nagaur', 'Neem Ka Thana',
      'Pali', 'Phalodi', 'Pratapgarh', 'Rajsamand', 'Salumbar', 'Sanchore', 'Sawai Madhopur',
      'Shahpura', 'Sikar', 'Sirohi', 'Sri Ganganagar', 'Tonk', 'Udaipur',
    ],
    cities: [
      { name: 'Ajmer', district: 'Ajmer', pincode: '305001' },
      { name: 'Alwar', district: 'Alwar', pincode: '301001' },
      { name: 'Bikaner', district: 'Bikaner', pincode: '334001' },
      { name: 'Jaipur', district: 'Jaipur', pincode: '302001' },
      { name: 'Jodhpur', district: 'Jodhpur', pincode: '342001' },
      { name: 'Kota', district: 'Kota', pincode: '324001' },
      { name: 'Pilani', district: 'Jhunjhunu', pincode: '333031' },
      { name: 'Sikar', district: 'Sikar', pincode: '332001' },
      { name: 'Udaipur', district: 'Udaipur', pincode: '313001' },
    ],
  },
  {
    name: 'Sikkim',
    type: 'State',
    districts: ['Gangtok', 'Gyalshing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng'],
    cities: [
      { name: 'Gangtok', district: 'Gangtok', pincode: '737101' },
      { name: 'Gyalshing', district: 'Gyalshing', pincode: '737111' },
      { name: 'Mangan', district: 'Mangan', pincode: '737116' },
      { name: 'Namchi', district: 'Namchi', pincode: '737126' },
    ],
  },
  {
    name: 'Tamil Nadu',
    type: 'State',
    districts: [
      'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 'Dindigul',
      'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanyakumari', 'Karur', 'Krishnagiri', 'Madurai',
      'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Perambalur', 'Pudukkottai', 'Ramanathapuram',
      'Ranipet', 'Salem', 'Sivaganga', 'Tenkasi', 'Thanjavur', 'The Nilgiris', 'Theni',
      'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 'Tirupathur', 'Tiruppur', 'Tiruvallur',
      'Tiruvannamalai', 'Tiruvarur', 'Vellore', 'Viluppuram', 'Virudhunagar',
    ],
    cities: [
      { name: 'Chennai', district: 'Chennai', pincode: '600001' },
      { name: 'Coimbatore', district: 'Coimbatore', pincode: '641001' },
      { name: 'Erode', district: 'Erode', pincode: '638001' },
      { name: 'Madurai', district: 'Madurai', pincode: '625001' },
      { name: 'Salem', district: 'Salem', pincode: '636001' },
      { name: 'Thanjavur', district: 'Thanjavur', pincode: '613001' },
      { name: 'Tiruchirappalli', district: 'Tiruchirappalli', pincode: '620001' },
      { name: 'Tirunelveli', district: 'Tirunelveli', pincode: '627001' },
      { name: 'Vellore', district: 'Vellore', pincode: '632001' },
    ],
  },
  {
    name: 'Telangana',
    type: 'State',
    districts: [
      'Adilabad', 'Bhadradri Kothagudem', 'Hanumakonda', 'Hyderabad', 'Jagtial', 'Jangaon',
      'Jayashankar Bhupalapally', 'Jogulamba Gadwal', 'Kamareddy', 'Karimnagar', 'Khammam',
      'Komaram Bheem Asifabad', 'Mahabubabad', 'Mahabubnagar', 'Mancherial', 'Medak',
      'Medchal-Malkajgiri', 'Mulugu', 'Nagarkurnool', 'Nalgonda', 'Narayanpet', 'Nirmal',
      'Nizamabad', 'Peddapalli', 'Rajanna Sircilla', 'Ranga Reddy', 'Sangareddy', 'Siddipet',
      'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal', 'Yadadri Bhuvanagiri',
    ],
    cities: [
      { name: 'Hyderabad', district: 'Hyderabad', pincode: '500001' },
      { name: 'Karimnagar', district: 'Karimnagar', pincode: '505001' },
      { name: 'Khammam', district: 'Khammam', pincode: '507001' },
      { name: 'Mahbubnagar', district: 'Mahabubnagar', pincode: '509001' },
      { name: 'Nizamabad', district: 'Nizamabad', pincode: '503001' },
      { name: 'Secunderabad', district: 'Hyderabad', pincode: '500003' },
      { name: 'Warangal', district: 'Warangal', pincode: '506002' },
    ],
  },
  {
    name: 'Tripura',
    type: 'State',
    districts: [
      'Dhalai', 'Gomati', 'Khowai', 'North Tripura', 'Sepahijala', 'South Tripura', 'Unakoti',
      'West Tripura',
    ],
    cities: [
      { name: 'Agartala', district: 'West Tripura', pincode: '799001' },
      { name: 'Dharmanagar', district: 'North Tripura', pincode: '799250' },
      { name: 'Kailashahar', district: 'Unakoti', pincode: '799277' },
      { name: 'Udaipur', district: 'Gomati', pincode: '799120' },
    ],
  },
  {
    name: 'Uttar Pradesh',
    type: 'State',
    districts: [
      'Agra', 'Aligarh', 'Ambedkar Nagar', 'Amethi', 'Amroha', 'Auraiya', 'Ayodhya', 'Azamgarh',
      'Baghpat', 'Bahraich', 'Ballia', 'Balrampur', 'Banda', 'Barabanki', 'Bareilly', 'Basti',
      'Bhadohi', 'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria', 'Etah',
      'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Gautam Buddha Nagar', 'Ghaziabad',
      'Ghazipur', 'Gonda', 'Gorakhpur', 'Hamirpur', 'Hapur', 'Hardoi', 'Hathras', 'Jalaun',
      'Jaunpur', 'Jhansi', 'Kannauj', 'Kanpur Dehat', 'Kanpur Nagar', 'Kasganj', 'Kaushambi',
      'Kushinagar', 'Lakhimpur Kheri', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba', 'Mainpuri',
      'Mathura', 'Mau', 'Meerut', 'Mirzapur', 'Moradabad', 'Muzaffarnagar', 'Pilibhit',
      'Pratapgarh', 'Prayagraj', 'Rae Bareli', 'Rampur', 'Saharanpur', 'Sambhal',
      'Sant Kabir Nagar', 'Shahjahanpur', 'Shamli', 'Shravasti', 'Siddharthnagar', 'Sitapur',
      'Sonbhadra', 'Sultanpur', 'Unnao', 'Varanasi',
    ],
    cities: [
      { name: 'Agra', district: 'Agra', pincode: '282001' },
      { name: 'Aligarh', district: 'Aligarh', pincode: '202001' },
      { name: 'Ayodhya', district: 'Ayodhya', pincode: '224001' },
      { name: 'Bareilly', district: 'Bareilly', pincode: '243001' },
      { name: 'Ghaziabad', district: 'Ghaziabad', pincode: '201001' },
      { name: 'Gorakhpur', district: 'Gorakhpur', pincode: '273001' },
      { name: 'Greater Noida', district: 'Gautam Buddha Nagar', pincode: '201306' },
      { name: 'Jhansi', district: 'Jhansi', pincode: '284001' },
      { name: 'Kanpur', district: 'Kanpur Nagar', pincode: '208001' },
      { name: 'Lucknow', district: 'Lucknow', pincode: '226001' },
      { name: 'Mathura', district: 'Mathura', pincode: '281001' },
      { name: 'Meerut', district: 'Meerut', pincode: '250001' },
      { name: 'Moradabad', district: 'Moradabad', pincode: '244001' },
      { name: 'Noida', district: 'Gautam Buddha Nagar', pincode: '201301' },
      { name: 'Prayagraj', district: 'Prayagraj', pincode: '211001' },
      { name: 'Varanasi', district: 'Varanasi', pincode: '221001' },
    ],
  },
  {
    name: 'Uttarakhand',
    type: 'State',
    districts: [
      'Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haridwar', 'Nainital',
      'Pauri Garhwal', 'Pithoragarh', 'Rudraprayag', 'Tehri Garhwal', 'Udham Singh Nagar',
      'Uttarkashi',
    ],
    cities: [
      { name: 'Almora', district: 'Almora', pincode: '263601' },
      { name: 'Dehradun', district: 'Dehradun', pincode: '248001' },
      { name: 'Haldwani', district: 'Nainital', pincode: '263139' },
      { name: 'Haridwar', district: 'Haridwar', pincode: '249401' },
      { name: 'Nainital', district: 'Nainital', pincode: '263001' },
      { name: 'Rishikesh', district: 'Dehradun', pincode: '249201' },
      { name: 'Roorkee', district: 'Haridwar', pincode: '247667' },
      { name: 'Rudrapur', district: 'Udham Singh Nagar', pincode: '263153' },
    ],
  },
  {
    name: 'West Bengal',
    type: 'State',
    districts: [
      'Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur', 'Darjeeling',
      'Hooghly', 'Howrah', 'Jalpaiguri', 'Jhargram', 'Kalimpong', 'Kolkata', 'Malda',
      'Murshidabad', 'Nadia', 'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur',
      'Purba Bardhaman', 'Purba Medinipur', 'Purulia', 'South 24 Parganas', 'Uttar Dinajpur',
    ],
    cities: [
      { name: 'Asansol', district: 'Paschim Bardhaman', pincode: '713301' },
      { name: 'Bardhaman', district: 'Purba Bardhaman', pincode: '713101' },
      { name: 'Durgapur', district: 'Paschim Bardhaman', pincode: '713201' },
      { name: 'Howrah', district: 'Howrah', pincode: '711101' },
      { name: 'Kalyani', district: 'Nadia', pincode: '741235' },
      { name: 'Kharagpur', district: 'Paschim Medinipur', pincode: '721301' },
      { name: 'Kolkata', district: 'Kolkata', pincode: '700001' },
      { name: 'Krishnanagar', district: 'Nadia', pincode: '741101' },
      { name: 'Siliguri', district: 'Darjeeling', pincode: '734001' },
    ],
  },
  {
    name: 'Andaman and Nicobar Islands',
    type: 'UT',
    districts: ['Nicobar', 'North and Middle Andaman', 'South Andaman'],
    cities: [
      { name: 'Car Nicobar', district: 'Nicobar', pincode: '744301' },
      { name: 'Diglipur', district: 'North and Middle Andaman', pincode: '744202' },
      { name: 'Mayabunder', district: 'North and Middle Andaman', pincode: '744204' },
      { name: 'Port Blair', district: 'South Andaman', pincode: '744101' },
    ],
  },
  {
    name: 'Chandigarh',
    type: 'UT',
    districts: ['Chandigarh'],
    cities: [{ name: 'Chandigarh', district: 'Chandigarh', pincode: '160017' }],
  },
  {
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    type: 'UT',
    districts: ['Dadra and Nagar Haveli', 'Daman', 'Diu'],
    cities: [
      { name: 'Daman', district: 'Daman', pincode: '396210' },
      { name: 'Diu', district: 'Diu', pincode: '396520' },
      { name: 'Silvassa', district: 'Dadra and Nagar Haveli', pincode: '396230' },
    ],
  },
  {
    name: 'Delhi',
    type: 'UT',
    districts: [
      'Central Delhi', 'Central North', 'East Delhi', 'New Delhi', 'North Delhi',
      'North East Delhi', 'North West Delhi', 'Old Delhi', 'Outer North', 'Shahdara',
      'South Delhi', 'South East Delhi', 'South West Delhi', 'West Delhi',
    ],
    cities: [
      { name: 'Dwarka', district: 'South West Delhi', pincode: '110075' },
      { name: 'New Delhi', district: 'New Delhi', pincode: '110001' },
      { name: 'North Delhi (DU North Campus)', district: 'North Delhi', pincode: '110007' },
      { name: 'Old Delhi', district: 'Central Delhi', pincode: '110006' },
      { name: 'Rohini', district: 'North West Delhi', pincode: '110085' },
      { name: 'South Delhi', district: 'South Delhi', pincode: '110016' },
    ],
  },
  {
    name: 'Jammu and Kashmir',
    type: 'UT',
    districts: [
      'Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal', 'Jammu', 'Kathua',
      'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch', 'Pulwama', 'Rajouri', 'Ramban', 'Reasi', 'Samba',
      'Shopian', 'Srinagar', 'Udhampur',
    ],
    cities: [
      { name: 'Anantnag', district: 'Anantnag', pincode: '192101' },
      { name: 'Baramulla', district: 'Baramulla', pincode: '193101' },
      { name: 'Jammu', district: 'Jammu', pincode: '180001' },
      { name: 'Katra', district: 'Reasi', pincode: '182301' },
      { name: 'Srinagar', district: 'Srinagar', pincode: '190001' },
      { name: 'Udhampur', district: 'Udhampur', pincode: '182101' },
    ],
  },
  {
    name: 'Ladakh',
    type: 'UT',
    districts: ['Changthang', 'Drass', 'Kargil', 'Leh', 'Nubra', 'Sankoo', 'Sham', 'Zanskar'],
    cities: [
      { name: 'Kargil', district: 'Kargil', pincode: '194103' },
      { name: 'Leh', district: 'Leh', pincode: '194101' },
    ],
  },
  {
    name: 'Lakshadweep',
    type: 'UT',
    districts: ['Lakshadweep'],
    cities: [
      { name: 'Agatti', district: 'Lakshadweep', pincode: '682553' },
      { name: 'Kavaratti', district: 'Lakshadweep', pincode: '682555' },
      { name: 'Minicoy', district: 'Lakshadweep', pincode: '682559' },
    ],
  },
  {
    name: 'Puducherry',
    type: 'UT',
    districts: ['Karaikal', 'Mahe', 'Puducherry', 'Yanam'],
    cities: [
      { name: 'Karaikal', district: 'Karaikal', pincode: '609602' },
      { name: 'Mahe', district: 'Mahe', pincode: '673310' },
      { name: 'Puducherry', district: 'Puducherry', pincode: '605001' },
      { name: 'Yanam', district: 'Yanam', pincode: '533464' },
    ],
  },
];

export const INDIA_STATES_ONLY = INDIA_STATES_AND_UTS.filter((item) => item.type === 'State');
export const INDIA_UTS_ONLY = INDIA_STATES_AND_UTS.filter((item) => item.type === 'UT');

export function getDistrictsForState(stateName) {
  if (!stateName) {
    return INDIA_STATES_AND_UTS.flatMap((s) =>
      s.districts.map((d) => ({ name: d, state: s.name }))
    ).sort((a, b) => a.name.localeCompare(b.name));
  }
  const found = INDIA_STATES_AND_UTS.find(
    (s) => s.name.toLowerCase() === String(stateName).trim().toLowerCase()
  );
  if (!found) return [];
  return found.districts.map((d) => ({ name: d, state: found.name }));
}

export function getCitiesForState(stateName, districtName = '') {
  if (!stateName && !districtName) {
    return INDIA_STATES_AND_UTS.flatMap((s) =>
      s.cities.map((c) => ({ ...c, state: s.name }))
    ).sort((a, b) => a.name.localeCompare(b.name));
  }

  let pool = [];
  if (stateName) {
    const found = INDIA_STATES_AND_UTS.find(
      (s) => s.name.toLowerCase() === String(stateName).trim().toLowerCase()
    );
    if (!found) return [];
    pool = found.cities.map((c) => ({ ...c, state: found.name }));
  } else {
    pool = INDIA_STATES_AND_UTS.flatMap((s) => s.cities.map((c) => ({ ...c, state: s.name })));
  }

  if (districtName) {
    const dNeedle = String(districtName).trim().toLowerCase();
    const filtered = pool.filter((c) => c.district && c.district.toLowerCase() === dNeedle);
    if (filtered.length > 0) return filtered;
  }

  return pool;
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
      return {
        state: state.name,
        district: exact.district,
        city: exact.name,
        pincode: exact.pincode,
        exact: true,
      };
    }
  }

  for (const state of INDIA_STATES_AND_UTS) {
    const prefix = state.cities.find((c) => c.pincode.startsWith(pin.slice(0, 3)));
    if (prefix) {
      return {
        state: state.name,
        district: prefix.district,
        city: prefix.name,
        pincode: prefix.pincode,
        exact: false,
      };
    }
  }
  return null;
}
