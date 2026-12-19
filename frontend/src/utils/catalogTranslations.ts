import type { HomeBanner } from '../types/store';

export type StoreLocale = 'en' | 'ta';

interface CategoryTranslation {
  name: string;
  description: string;
}

interface ProductTranslation {
  name: string;
  description: string;
  unitNote?: string;
}

interface BannerTranslation {
  title: string;
  subtitle: string;
  badge: string;
  ctaLabel: string;
}

const categoryTranslations: Record<string, CategoryTranslation> = {
  'grains-millets-seeds': {
    name: 'தானியங்கள், சிறுதானியங்கள் & விதைகள்',
    description: 'மக்காச்சோளம், நெல், சோளம், கம்பு, கேழ்வரகு மற்றும் தேர்ந்தெடுக்கப்பட்ட விதை வகைகள்.'
  },
  'rice-pulses-poha': {
    name: 'அரிசி, பருப்பு & அவல்',
    description: 'சீரக சம்பா, பாசுமதி, கருப்பு கவுனி, மாப்பிள்ளை சம்பா, உளுந்து மற்றும் சிவப்பு/வெள்ளை அவல்.'
  },
  'flours-staples': {
    name: 'மாவு & சமையல் அத்தியாவசியங்கள்',
    description: 'மைதா, ரவை, உப்பு, வெல்லம், அப்பளம் மற்றும் தினசரி சமையல் பொருட்கள்.'
  },
  'spices-masalas-condiments': {
    name: 'மசாலா, மசாலாப் பொடிகள் & ஊறுகாய்',
    description: 'மிளகு, வெந்தயம், ஏலக்காய், காய்ந்த மிளகாய், இட்லி பொடி, மீன் மசாலா மற்றும் ஊறுகாய்.'
  },
  'dry-fruits-grocery-essentials': {
    name: 'உலர் பழங்கள் & மளிகைப் பொருட்கள்',
    description: 'உலர் திராட்சை, முந்திரி மற்றும் பிற பட்டியலிடப்பட்ட மளிகைப் பொருட்கள்.'
  },
  'animal-feed-oil-cakes-bran': {
    name: 'கால்நடை தீவனம், பிண்ணாக்கு & தவிடு',
    description: 'கடலைப் பிண்ணாக்கு, எள் பிண்ணாக்கு, தேங்காய் பிண்ணாக்கு, பருத்திவிதை பிண்ணாக்கு, தவிடு மற்றும் தீவனக் கலவை.'
  },
  'household-cleaning-pooja': {
    name: 'வீட்டு தேவைகள், சுத்தம் & பூஜை',
    description: 'லைசால், ஹார்பிக், ஊதுபத்தி மற்றும் தினசரி வீட்டு உபயோகப் பொருட்கள்.'
  },
  'hardware-electrical': {
    name: 'ஹார்டுவேர் & எலக்ட்ரிக்கல் (தேர்ந்தெடுக்கப்பட்டவை)',
    description: 'ஜி.ஐ பைப்/ஃபிட்டிங்ஸ், ஒயர், ஆணிகள், டேப் மற்றும் பைப் ரீல் வகைகள்.'
  }
};

const categoryNameToSlug: Record<string, string> = {
  'grains, millets & seeds': 'grains-millets-seeds',
  'rice, pulses & poha': 'rice-pulses-poha',
  'flours & staples': 'flours-staples',
  'spices, masalas & condiments': 'spices-masalas-condiments',
  'dry fruits & grocery essentials': 'dry-fruits-grocery-essentials',
  'animal feed, oil cakes & bran': 'animal-feed-oil-cakes-bran',
  'household, cleaning & pooja': 'household-cleaning-pooja',
  'hardware & electrical (selected)': 'hardware-electrical'
};

const productTranslations: Record<string, ProductTranslation> = {
  'ks-maize': {
    name: 'மக்காச்சோளம் (Maize)',
    description: 'வீட்டு மற்றும் பண்ணை பயன்பாட்டிற்காக வெயிலில் உலர்த்தப்பட்டு சுத்தம் செய்யப்பட்ட முழு மஞ்சள் மக்காச்சோளம்.',
    unitNote: 'சுத்தம் செய்யப்பட்ட முழு தானியம்'
  },
  'ks-paddy': {
    name: 'நெல் (Paddy)',
    description: 'பாரம்பரிய அரைவை மற்றும் பண்ணை பயன்பாட்டிற்காக நிலையான எடைகளில் பேக் செய்யப்பட்ட சுத்தமான நெல்.',
    unitNote: 'முழு நெல் தானியம்'
  },
  'ks-sorghum': {
    name: 'சோளம் (Sorghum)',
    description: 'தினசரி தோசை, ரொட்டி மற்றும் சிறுதானிய உணவுகளுக்காக சுத்தம் செய்யப்பட்ட பாரம்பரிய வெள்ளை சோளம்.',
    unitNote: 'சுத்தம் செய்யப்பட்ட சிறுதானியம்'
  },
  'ks-kambu': {
    name: 'கம்பு (Pearl Millet)',
    description: 'கூழ், தோசை மற்றும் கஞ்சிக்கு ஏற்ற கல் நீக்கப்பட்ட உள்ளூர் கம்பு.',
    unitNote: 'பண்ணை சிறுதானியம்'
  },
  'ks-kelvaragu': {
    name: 'கேழ்வரகு / ராகி (Finger Millet)',
    description: 'களி, மால்ட் மற்றும் தினசரி சமையலுக்கு ஏற்ற கால்சியம் நிறைந்த முழு கேழ்வரகு.',
    unitNote: 'முழு ராகி தானியம்'
  },
  'ks-seed-varieties': {
    name: 'விதை வகைகள் (தேர்ந்தெடுக்கப்பட்டவை)',
    description: 'காவேரி ஸ்டோர்ஸில் பருவகாலத்தில் கிடைக்கும் தேர்ந்தெடுக்கப்பட்ட விவசாய மற்றும் சமையலறை விதை வகைகள்.',
    unitNote: 'தேர்ந்தெடுக்கப்பட்ட விதை பேக்குகள்'
  },
  'ks-seeraga-samba': {
    name: 'சீரக சம்பா அரிசி',
    description: 'பிரியாணி மற்றும் தென்னிந்திய விசேஷ உணவுகளுக்கு ஏற்ற நறுமணமிக்க குறுகிய தானிய சீரக சம்பா அரிசி.',
    unitNote: 'நறுமணமிக்க பழைய அரிசி'
  },
  'ks-basmati': {
    name: 'பாசுமதி அரிசி',
    description: 'ஒட்டாத, உதிரியான சமையலுக்கு ஏற்ற நீளமான பழைய பாசுமதி அரிசி.',
    unitNote: 'நீளமான பழைய அரிசி'
  },
  'ks-karuppu-kavuni': {
    name: 'கருப்பு கவுனி அரிசி',
    description: 'நார்ச்சத்து, ஆன்டிஆக்ஸிடன்ட்கள் மற்றும் இயற்கை சத்துக்கள் நிறைந்த தமிழ்நாட்டின் பாரம்பரிய கருப்பு அரிசி.',
    unitNote: 'பாரம்பரிய முழு அரிசி'
  },
  'ks-mappillai-samba': {
    name: 'மாப்பிள்ளை சம்பா அரிசி',
    description: 'வலிமை, இரும்புச்சத்து மற்றும் அன்றாட சத்தான உணவிற்கு பெயர் பெற்ற சத்தான சிவப்பு மாப்பிள்ளை சம்பா அரிசி.',
    unitNote: 'பாரம்பரிய சிவப்பு அரிசி'
  },
  'ks-urad-dal': {
    name: 'உளுந்து (Urad Dal)',
    description: 'மொறுமொறுப்பான தோசை, மென்மையான இட்லி மாவு மற்றும் தினசரி தாளிப்பிற்கு ஏற்ற உயர்தர முழு உளுந்து.',
    unitNote: 'சார்ட்டெக்ஸ் சுத்தம் செய்யப்பட்டது'
  },
  'ks-red-aval': {
    name: 'சிவப்பு அவல் (Red Poha)',
    description: 'விரைவான காலை உணவு, உப்புமா மற்றும் சிற்றுண்டிகளுக்கான புதிதாக தயாரிக்கப்பட்ட சிவப்பு அரிசி அவல்.',
    unitNote: 'சிவப்பு அரிசி அவல்'
  },
  'ks-white-aval': {
    name: 'வெள்ளை அவல் (White Poha)',
    description: 'டிபன் மற்றும் பண்டிகை இனிப்பு அவலுக்கு ஏற்ற லேசான, மொறுமொறுப்பான வெள்ளை அரிசி அவல்.',
    unitNote: 'வெள்ளை அரிசி அவல்'
  },
  'ks-maida': {
    name: 'மைதா (Maida)',
    description: 'பரோட்டா, பேக்கரி மற்றும் சிற்றுண்டிகளுக்காக சுகாதாரமாக பேக் செய்யப்பட்ட மெல்லிய கோதுமை மாவு.',
    unitNote: 'மெல்லிய மாவு'
  },
  'ks-rava': {
    name: 'ரவை (Sooji)',
    description: 'மென்மையான உப்புமா, கேசரி மற்றும் ரவா தோசைக்கு ஏற்ற சுத்தமான கோதுமை ரவை.',
    unitNote: 'சுத்தமான கோதுமை ரவை'
  },
  'ks-salt': {
    name: 'சமையல் உப்பு',
    description: 'தினசரி சமையலறை பயன்பாட்டிற்கான அயோடின் கலந்த தூள் மற்றும் கல் உப்பு.',
    unitNote: 'சமையலறை அத்தியாவசியம்'
  },
  'ks-jaggery': {
    name: 'வெல்லம் (Jaggery)',
    description: 'பாயசம், பொங்கல் மற்றும் தினசரி சமையலுக்கு ஏற்ற சுத்திகரிக்கப்படாத பாரம்பரிய கரும்பு வெல்லம்.',
    unitNote: 'இயற்கை கரும்பு இனிப்பு'
  },
  'ks-appalam': {
    name: 'அப்பளம்',
    description: 'தினசரி தென்னிந்திய உணவுகளுக்காக தயாரிக்கப்பட்ட மொறுமொறுப்பான உளுந்து அப்பளம்.',
    unitNote: 'மொறுமொறுப்பான பேக்'
  },
  'ks-pepper': {
    name: 'கருப்பு மிளகு',
    description: 'சிறிய மற்றும் குடும்ப அளவு பேக்குகளில் சுத்தம் செய்து பேக் செய்யப்பட்ட நறுமணமிக்க முழு கருப்பு மிளகு.',
    unitNote: 'முழு மசாலா'
  },
  'ks-fenugreek': {
    name: 'வெந்தயம்',
    description: 'இட்லி மாவு, குழம்பு மற்றும் தாளிப்பிற்கு ஏற்ற சுத்தமான பொன்னிற வெந்தயம்.',
    unitNote: 'முழு மசாலா விதை'
  },
  'ks-cardamom': {
    name: 'ஏலக்காய்',
    description: 'தேநீர், பாயசம், பிரியாணி மற்றும் இனிப்புகளுக்கான நறுமணமிக்க முழு பச்சை ஏலக்காய்.',
    unitNote: 'நறுமணமிக்க முழு ஏலக்காய்'
  },
  'ks-dry-chilli': {
    name: 'காய்ந்த மிளகாய்',
    description: 'தினசரி தாளிப்பு மற்றும் மசாலா அரைப்பதற்கு ஏற்ற நல்ல நிறமும் காரமும் கொண்ட வெயிலில் உலர்த்திய சிவப்பு மிளகாய்.',
    unitNote: 'வெயிலில் உலர்த்திய மிளகாய்'
  },
  'ks-idli-powder': {
    name: 'இட்லி மிளகாய் பொடி',
    description: 'சரியான காரம் மற்றும் நறுமணத்துடன் புதிதாக வறுத்து அரைக்கப்பட்ட தென்னிந்திய இட்லி மிளகாய் பொடி.',
    unitNote: 'பாரம்பரிய மசாலா கலவை'
  },
  'ks-fish-masala': {
    name: 'மீன் மசாலா',
    description: 'வறுத்த மசாலாப் பொருட்களால் தயாரிக்கப்பட்ட சுவையான மீன் குழம்பு மற்றும் வறுவல் மசாலா.',
    unitNote: 'புதிய மசாலா கலவை'
  },
  'ks-pickles': {
    name: 'ஊறுகாய்',
    description: 'சுகாதாரமாக பேக் செய்யப்பட்ட பாரம்பரிய தென்னிந்திய மாங்காய், எலுமிச்சை மற்றும் பூண்டு ஊறுகாய்.',
    unitNote: 'ஊறுகாய் பேக்'
  },
  'ks-raisins': {
    name: 'உலர் திராட்சை',
    description: 'பாயசம், கேசரி, பேக்கிங் மற்றும் ஆரோக்கியமான சிற்றுண்டிக்கு ஏற்ற இனிப்பான விதையில்லா பொன்னிற திராட்சை.',
    unitNote: 'புதிதாக பேக் செய்யப்பட்டது'
  },
  'ks-cashew': {
    name: 'முந்திரி பருப்பு',
    description: 'பண்டிகை இனிப்புகள், பிரியாணி மற்றும் சிற்றுண்டிக்கு ஏற்ற சுத்தமான முழு முந்திரி பருப்பு.',
    unitNote: 'முழு தரமான முந்திரி'
  },
  'ks-groundnut-cake': {
    name: 'கடலைப் பிண்ணாக்கு',
    description: 'கறவை மாடுகள் மற்றும் கால்நடை ஊட்டச்சத்துக்கான சுத்தமான செக்கு கடலைப் பிண்ணாக்கு.',
    unitNote: 'கால்நடை & பண்ணை தீவனம்'
  },
  'ks-sesame-cake': {
    name: 'எள் பிண்ணாக்கு',
    description: 'கால்நடைகளின் ஆரோக்கியமான வளர்ச்சிக்கு ஏற்ற சத்து நிறைந்த செக்கு எள் பிண்ணாக்கு.',
    unitNote: 'இயற்கை பிண்ணாக்கு'
  },
  'ks-coconut-cake': {
    name: 'தேங்காய் பிண்ணாக்கு',
    description: 'மாடுகள் மற்றும் பண்ணை விலங்குகளுக்காக பேக் செய்யப்பட்ட சுத்தமான கொப்பரை தேங்காய் பிண்ணாக்கு.',
    unitNote: 'கறவை மாடு தீவனம்'
  },
  'ks-cottonseed-cake': {
    name: 'பருத்திவிதை பிண்ணாக்கு',
    description: 'பால் உற்பத்தி மற்றும் மாடுகளின் ஆரோக்கியத்தை மேம்படுத்தும் புரதம் நிறைந்த பருத்திவிதை பிண்ணாக்கு.',
    unitNote: 'புரத கால்நடை தீவனம்'
  },
  'ks-bran': {
    name: 'கோதுமை & அரிசி தவிடு',
    description: 'மாடுகள், ஆடுகள் மற்றும் கோழி தீவனத்திற்கான புதிதாக அரைக்கப்பட்ட தானிய தவிடு.',
    unitNote: 'பண்ணை தவிடு'
  },
  'ks-feed-mix': {
    name: 'சமச்சீர் கால்நடை தீவனக் கலவை',
    description: 'தானியங்கள், தவிடு மற்றும் பிண்ணாக்குகள் கொண்டு தயாரிக்கப்பட்ட உடனடி சமச்சீர் கால்நடை தீவனம்.',
    unitNote: 'தயாரிக்கப்பட்ட தீவனக் கலவை'
  },
  'ks-lysol': {
    name: 'லைசால் தரை சுத்தப்படுத்தி',
    description: 'தினசரி வீட்டு சுகாதாரத்திற்கான பயனுள்ள தரை மற்றும் மேற்பரப்பு கிருமிநாசினி திரவம்.',
    unitNote: 'சீல் செய்யப்பட்ட பாட்டில்'
  },
  'ks-harpic': {
    name: 'ஹார்பிக் கழிவறை சுத்தப்படுத்தி',
    description: 'தினசரி வீட்டு சுத்தத்திற்கான ஆழமாக சுத்தம் செய்யும் குளியலறை கிருமிநாசினி திரவம்.',
    unitNote: 'சீல் செய்யப்பட்ட பாட்டில்'
  },
  'ks-incense-sticks': {
    name: 'ஊதுபத்தி & பூஜை பொருட்கள்',
    description: 'நறுமணமிக்க ஊதுபத்தி, கற்பூரம் மற்றும் தினசரி வீட்டு பூஜை பொருட்கள்.',
    unitNote: 'தினசரி பூஜை பேக்'
  },
  'ks-gi-pipe-fittings': {
    name: 'ஜி.ஐ பைப் & ஃபிட்டிங்ஸ்',
    description: 'வீட்டு மற்றும் பண்ணை தண்ணீர் குழாய்களுக்கான தேர்ந்தெடுக்கப்பட்ட ஜி.ஐ எல்போ, கப்ளிங் மற்றும் ஃபிட்டிங்ஸ்.',
    unitNote: 'தேர்ந்தெடுக்கப்பட்ட இருப்பு'
  },
  'ks-wire': {
    name: 'எலக்ட்ரிக்கல் ஒயர்',
    description: 'வீட்டு பழுது மற்றும் வயரிங் பணிகளுக்கான காப்பிடப்பட்ட செப்பு மின்சார ஒயர்.',
    unitNote: 'தேர்ந்தெடுக்கப்பட்ட மின்சாரப் பொருள்'
  },
  'ks-nails': {
    name: 'இரும்பு ஆணிகள்',
    description: 'தச்சு மற்றும் பண்ணை பழுதுபார்ப்புகளுக்காக எடை வாரியாக பேக் செய்யப்பட்ட உறுதியான இரும்பு ஆணிகள்.',
    unitNote: 'ஹார்டுவேர் பொருள்'
  },
  'ks-tape': {
    name: 'எலக்ட்ரிக்கல் இன்சுலேஷன் டேப்',
    description: 'வீட்டு மற்றும் விவசாய வயரிங் பணிகளுக்கான தீ-எதிர்ப்பு PVC மின்சார இன்சுலேஷன் டேப்.',
    unitNote: 'ஒற்றை ரோல்'
  },
  'ks-pipe-reel': {
    name: 'பைப் ரீல் (Pipe Reel)',
    description: 'பண்ணை மற்றும் வீட்டு தண்ணீர் பயன்பாட்டிற்கான நீடித்து உழைக்கும் தண்ணீர் குழாய் / பைப் ரீல்.',
    unitNote: 'தேர்ந்தெடுக்கப்பட்ட இருப்பு'
  }
};

const productNameMap: Record<string, string> = {
  'maize (makka cholam)': 'ks-maize',
  'paddy (nel)': 'ks-paddy',
  'sorghum (cholam)': 'ks-sorghum',
  'pearl millet (kambu)': 'ks-kambu',
  'finger millet (kelvaragu)': 'ks-kelvaragu',
  'seed varieties (selected)': 'ks-seed-varieties',
  'seeraga samba rice': 'ks-seeraga-samba',
  'basmati rice': 'ks-basmati',
  'karuppu kavuni rice': 'ks-karuppu-kavuni',
  'mappillai samba rice': 'ks-mappillai-samba',
  'urad dal': 'ks-urad-dal',
  'red aval (poha)': 'ks-red-aval',
  'white aval (poha)': 'ks-white-aval',
  'maida': 'ks-maida',
  'rava (sooji)': 'ks-rava',
  'cooking salt': 'ks-salt',
  'jaggery (vellam)': 'ks-jaggery',
  'appalam': 'ks-appalam',
  'black pepper': 'ks-pepper',
  'fenugreek (vendhayam)': 'ks-fenugreek',
  'cardamom (elakkai)': 'ks-cardamom',
  'dry chilli': 'ks-dry-chilli',
  'idli powder (idli milagai podi)': 'ks-idli-powder',
  'fish masala': 'ks-fish-masala',
  'pickles': 'ks-pickles',
  'raisins (dry grapes)': 'ks-raisins',
  'cashew nuts': 'ks-cashew',
  'groundnut cake (kadalai punnakku)': 'ks-groundnut-cake',
  'sesame cake (ellu punnakku)': 'ks-sesame-cake',
  'coconut cake (thengai punnakku)': 'ks-coconut-cake',
  'cottonseed cake': 'ks-cottonseed-cake',
  'wheat & rice bran (thavidu)': 'ks-bran',
  'balanced cattle feed mix': 'ks-feed-mix',
  'lysol surface disinfectant': 'ks-lysol',
  'harpic toilet cleaner': 'ks-harpic',
  'incense sticks & pooja essentials': 'ks-incense-sticks',
  'gi pipe & fittings': 'ks-gi-pipe-fittings',
  'electrical wire': 'ks-wire',
  'iron nails': 'ks-nails',
  'electrical insulation tape': 'ks-tape',
  'pipe reel': 'ks-pipe-reel'
};

const grainsHeroSubtitleTa =
  'சுத்தம் செய்யப்பட்ட சிறுதானியங்கள், பாரம்பரிய அரிசி வகைகள், மசாலா, கால்நடை தீவனம், வீட்டு சுத்தப்படுத்திகள் மற்றும் தேர்ந்தெடுக்கப்பட்ட ஹார்டுவேர் பொருட்களை காவேரி ஸ்டோர்ஸில் நேரடியாக ஆர்டர் செய்யுங்கள்.';

const bannerTranslations: Record<string, BannerTranslation> = {
  'banner-1': {
    title: 'புதிய மளிகைப் பொருட்கள், ஆரோக்கியமான வாழ்க்கை!',
    subtitle: 'சுத்தமான சிறுதானியங்கள், பாரம்பரிய அரிசி வகைகள், மசாலா, கால்நடை தீவனம் மற்றும் வீட்டு சுத்தப்படுத்திகளை காவேரி ஸ்டோர்ஸில் ஆர்டர் செய்யுங்கள்.',
    badge: 'காவேரி ஸ்டோர்ஸ் · வங்கல் செக்போஸ்ட்',
    ctaLabel: 'அனைத்து வகைகளும்'
  },
  'banner-2': {
    title: 'பாரம்பரிய அரிசி & சிறுதானியங்கள்',
    subtitle: 'சீரக சம்பா, கருப்பு கவுனி, மாப்பிள்ளை சம்பா, கம்பு & கேழ்வரகு 500 கி, 1 கிலோ, 2 கிலோ மற்றும் 5 கிலோ பேக்குகளில்.',
    badge: 'அரிசி & சிறுதானியங்கள்',
    ctaLabel: 'அரிசி & பருப்பு வாங்குங்கள்'
  },
  'home-hero-grains': {
    title: 'புதிய தானியங்கள், சிறுதானியங்கள் & வாங்கல், கரூரின் அன்றாட மளிகைப் பொருட்கள்',
    subtitle: grainsHeroSubtitleTa,
    badge: 'காவேரி ஸ்டோர்ஸ் · வங்கல் செக்போஸ்ட்',
    ctaLabel: 'அனைத்து வகைகளும்'
  },
  'home-hero-fresh-grains': {
    title: 'புதிய தானியங்கள்',
    subtitle: grainsHeroSubtitleTa,
    badge: 'காவேரி ஸ்டோர்ஸ் · வங்கல் செக்போஸ்ட்',
    ctaLabel: 'இப்போது வாங்குங்கள்'
  },
  'spotlight-1': {
    title: 'பாரம்பரிய அரிசி & பருப்பு',
    subtitle: 'சீரக சம்பா, கருப்பு கவுனி & உளுந்து',
    badge: '',
    ctaLabel: 'இப்போது வாங்குங்கள்'
  },
  'spotlight-2': {
    title: 'மசாலா, பொடிகள் & அத்தியாவசியங்கள்',
    subtitle: 'மிளகு, ஏலக்காய், மிளகாய் & வெல்லம்',
    badge: '',
    ctaLabel: 'இப்போது வாங்குங்கள்'
  },
  'spotlight-3': {
    title: 'கால்நடை தீவனம் & பிண்ணாக்கு',
    subtitle: 'கடலை, எள், தேங்காய் பிண்ணாக்கு & தவிடு',
    badge: '',
    ctaLabel: 'இப்போது வாங்குங்கள்'
  }
};

const bannerTitleMap: Record<string, string> = {
  'fresh groceries, healthy life!': 'banner-1',
  'heritage rice & traditional millets': 'banner-2',
  'fresh grains': 'home-hero-fresh-grains',
  'fresh grains, millets & everyday groceries in vangal, karur': 'home-hero-grains',
  'heritage rice & pulses': 'spotlight-1',
  'spices, masalas & staples': 'spotlight-2',
  'animal feed & oil cakes': 'spotlight-3'
};

function resolveCategoryKey(slugOrName: string): string {
  const normalized = slugOrName.toLowerCase().trim();
  if (categoryTranslations[normalized]) return normalized;
  return categoryNameToSlug[normalized] || normalized;
}

function resolveProductKey(productId: string, nameFallback?: string): string {
  if (productTranslations[productId]) return productId;
  if (nameFallback) {
    const mapped = productNameMap[nameFallback.toLowerCase().trim()];
    if (mapped) return mapped;
  }
  return productId;
}

export function localizeCategoryName(slugOrName: string, locale: StoreLocale, fallback?: string): string {
  if (locale === 'en') return fallback || slugOrName;
  const key = resolveCategoryKey(slugOrName);
  return categoryTranslations[key]?.name || fallback || slugOrName;
}

export function localizeCategoryDescription(slugOrName: string, fallback: string, locale: StoreLocale): string {
  if (locale === 'en') return fallback;
  const key = resolveCategoryKey(slugOrName);
  return categoryTranslations[key]?.description || fallback;
}

export function localizeProductName(productId: string, fallback: string, locale: StoreLocale): string {
  if (locale === 'en') return fallback;
  const key = resolveProductKey(productId, fallback);
  return productTranslations[key]?.name || fallback;
}

export function localizeProductDescription(
  productId: string,
  fallback: string,
  locale: StoreLocale,
  nameFallback?: string
): string {
  if (locale === 'en') return fallback;
  const key = resolveProductKey(productId, nameFallback);
  return productTranslations[key]?.description || fallback;
}

export function localizeProductUnitNote(
  productId: string,
  fallback: string | undefined,
  locale: StoreLocale,
  nameFallback?: string
): string | undefined {
  if (!fallback || locale === 'en') return fallback;
  const key = resolveProductKey(productId, nameFallback);
  return productTranslations[key]?.unitNote || fallback;
}

export function localizeBanner(banner: HomeBanner | undefined, locale: StoreLocale): BannerTranslation | undefined {
  if (!banner) return undefined;
  if (locale === 'en') {
    return {
      title: banner.title,
      subtitle: banner.subtitle,
      badge: banner.badge,
      ctaLabel: banner.ctaLabel
    };
  }
  const key = bannerTranslations[banner.id]
    ? banner.id
    : bannerTitleMap[banner.title.toLowerCase().trim()] || banner.id;
  const translated = bannerTranslations[key];
  return {
    title: banner.titleTa?.trim() || translated?.title || banner.title,
    subtitle: banner.subtitleTa?.trim() || translated?.subtitle || banner.subtitle,
    badge: banner.badgeTa?.trim() || translated?.badge || banner.badge,
    ctaLabel: banner.ctaLabelTa?.trim() || translated?.ctaLabel || banner.ctaLabel
  };
}

export function localizeVariantLabel(label: string, locale: StoreLocale): string {
  if (locale === 'en') return label;
  return label
    .replace(/\bkg\b/gi, 'கிலோ')
    .replace(/\bml\b/gi, 'மி.லி')
    .replace(/\bg\b/gi, 'கி')
    .replace(/\bL\b/g, 'லி')
    .replace(/\bm\b/g, 'மீ')
    .replace(/\bPack\b/gi, 'பாக்கெட்')
    .replace(/\bPiece\b/gi, 'எண்ணம்')
    .replace(/\bSet\b/gi, 'செட்')
    .replace(/\bRoll\b/gi, 'ரோல்');
}

export function getProductSearchableTamil(productId: string, name: string, description: string, category: string, unitNote?: string): string {
  const key = resolveProductKey(productId, name);
  const p = productTranslations[key];
  const cat = categoryTranslations[resolveCategoryKey(category)];
  return [p?.name, p?.description, p?.unitNote, cat?.name, name, description, unitNote].filter(Boolean).join(' ').toLowerCase();
}
