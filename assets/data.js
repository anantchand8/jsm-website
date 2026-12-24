/* =====================================================================
   जन संघर्ष मोर्चा — website content
   Edit this file to add news, campaigns or photos. The home page, the
   campaigns page, the news page and the "मोर्चा मित्र" robot all read it.
   Dates are YYYY-MM-DD. Newest items can go anywhere: lists sort by date.
   ===================================================================== */

window.JSM = {
  /* ---------- contact ---------- */
  WHATSAPP: "",                         /* forms send here, e.g. "919412382674" */
  PHONE: "+91 94123 82674",
  EMAIL: "",
  HOURS: "",
  INSTAGRAM: "https://www.instagram.com/jansangharshmorchaa/",
  FACEBOOK: "https://www.facebook.com/share/19QmGa7KfK/",

  /* ---------- campaigns ----------
     area:   corr | welfare | labour | edu | land | uk
     status: done (action taken) | on (ongoing) | memo (memorandum) | closed
     hot:    true shows a red border (the latest win)                    */
  CAMPAIGNS: [
    { date: "2026-12-21", area: "edu", status: "done", hot: true,
      hi: { when: "21 दिसंबर 2026", place: "उत्तराखंड", title: "अतिथि शिक्षकों का मानदेय", text: "शासनादेश से ₹25,000 से ₹35,000 प्रतिमाह; लगभग 5 हजार शिक्षकों को राहत" },
      en: { when: "21 Dec 2026", place: "Uttarakhand", title: "Guest teachers' honorarium", text: "Government order raises it from ₹25,000 to ₹35,000 a month for about 5,000 teachers" } },
    { date: "2026-12-01", area: "welfare", status: "on",
      hi: { when: "दिसंबर 2026", place: "उत्तराखंड", title: "बिजली बिल में फिक्स चार्ज", text: "1 kW तक घरेलू कनेक्शन पर फिक्स चार्ज ख़त्म हो, बिल में हर चार्ज का हिसाब मिले" },
      en: { when: "Dec 2026", place: "Uttarakhand", title: "Fixed charges on power bills", text: "Scrap fixed charges up to 1 kW and itemise every charge on the bill" } },
    { date: "2026-10-31", area: "corr", status: "on",
      hi: { when: "अक्टूबर 2026", place: "उत्तराखंड", title: "सरकारी विभागों पर बिजली बकाया", text: "विभागों से UPCL का बकाया वसूला जाए" },
      en: { when: "Oct 2026", place: "Uttarakhand", title: "Power dues owed by departments", text: "Recover UPCL dues owed by government departments" } },
    { date: "2026-10-15", area: "corr", status: "on",
      hi: { when: "अक्टूबर 2026", place: "उत्तराखंड", title: "लेखपाल कार्य बहिष्कार", text: "प्रमाण पत्रों में देरी से जनता परेशान" },
      en: { when: "Oct 2026", place: "Uttarakhand", title: "Lekhpal work boycott", text: "Delays in citizens' certificates" } },
    { date: "2026-10-10", area: "labour", status: "done",
      hi: { when: "अक्टूबर 2026", place: "UPCL", title: "UPCL समान वेतन आदेश", text: "आदेश जारी; मोर्चा ने स्वागत किया" },
      en: { when: "Oct 2026", place: "UPCL", title: "UPCL equal-pay order", text: "Order issued; the Morcha welcomed it" } },
    { date: "2026-08-20", area: "labour", status: "done",
      hi: { when: "अगस्त 2026", place: "ऊर्जा निगम", title: "UPNL समान वेतन व शक्ति नहर", text: "प्रमुख सचिव ने MD स्तर पर वार्ता का निर्देश दिया" },
      en: { when: "Aug 2026", place: "Energy corporations", title: "UPNL equal pay & Shakti Canal", text: "Principal Secretary directed talks at MD level" } },
    { date: "2026-08-10", area: "land", status: "memo",
      hi: { when: "अगस्त 2026", place: "देहरादून", title: "भूमि सीमा व चाय बागान भूमि", text: "प्रतिबंधों की समीक्षा के लिए ज़िलाधिकारी को ज्ञापन" },
      en: { when: "Aug 2026", place: "Dehradun", title: "Land ceiling & tea-estate land", text: "Memorandum to the DM to review restrictions" } },
    { date: "2026-08-01", area: "welfare", status: "memo",
      hi: { when: "अगस्त 2026", place: "विकासनगर तहसील", title: "प्रधानमंत्री आवास योजना", text: "चयन सूची में अनियमितताओं पर तहसील घेराव; ज़िलाधिकारी के नाम ज्ञापन" },
      en: { when: "Aug 2026", place: "Vikasnagar tehsil", title: "PM housing scheme", text: "Tehsil gherao over irregularities in the selection list; memorandum to the DM" } },
    { date: "2026-05-15", area: "edu", status: "on",
      hi: { when: "मई 2026", place: "विकासनगर तहसील", title: "RTE विस्तार", text: "RTE कक्षा 12 तक बढ़े; निजी स्कूल कोटा के लिए तहसील घेराव" },
      en: { when: "May 2026", place: "Vikasnagar tehsil", title: "RTE extension", text: "Extend RTE to Class XII; tehsil gherao on the private-school quota" } },
    { date: "2025-06-01", area: "edu", status: "closed",
      hi: { when: "2025", place: "विकासनगर", title: "स्वास्थ्य सेवाएँ", text: "स्थानीय स्वास्थ्य सुविधाओं में सुधार के लिए प्रदर्शन" },
      en: { when: "2025", place: "Vikasnagar", title: "Health services", text: "Protest for better local health facilities" } },
    { date: "2023-01-01", area: "uk", status: "done",
      hi: { when: "2022–23", place: "उत्तराखंड", title: "थाना उन्नयन", text: "पुलिस मुख्यालय ने 26 थानों का प्रस्ताव गृह विभाग को भेजा" },
      en: { when: "2022–23", place: "Uttarakhand", title: "Police-station upgrades", text: "Police HQ sent a proposal for 26 stations to the Home Department" } },
    { date: "2021-01-01", area: "uk", status: "done",
      hi: { when: "2021", place: "देहरादून", title: "राज्य आंदोलनकारी आरक्षण", text: "प्रतिनिधिमंडल ने मुख्यमंत्री से भेंट की" },
      en: { when: "2021", place: "Dehradun", title: "Statehood-agitator reservation", text: "Delegation met the Chief Minister" } },
    { date: "2020-01-01", area: "uk", status: "done",
      hi: { when: "2020", place: "उत्तराखंड", title: "UJVNL JE नियुक्तियाँ", text: "राज्यपाल कार्यालय ने जाँच का निर्देश दिया" },
      en: { when: "2020", place: "Uttarakhand", title: "UJVNL JE appointments", text: "The Governor's office directed an inquiry" } },
    { date: "2018-01-01", area: "corr", status: "done",
      hi: { when: "2018", place: "देहरादून", title: "खनन से जुड़ी RTI", text: "सूचना आयोग ने जाँच का निर्देश दिया" },
      en: { when: "2018", place: "Dehradun", title: "Quarrying RTI", text: "The Information Commission directed an inquiry" } },
    { date: "2016-06-01", area: "welfare", status: "done",
      hi: { when: "2016", place: "उत्तराखंड", title: "दिव्यांग पेंशन", text: "मोर्चा की माँग के बाद ₹800 से ₹2,000" },
      en: { when: "2016", place: "Uttarakhand", title: "Disability pension", text: "Raised from ₹800 to ₹2,000 after the Morcha's demand" } },
    { date: "2016-01-01", area: "labour", status: "memo",
      hi: { when: "2016", place: "देहरादून", title: "कार्यभारित कर्मचारी", text: "नियमितीकरण और सुविधाओं की माँग" },
      en: { when: "2016", place: "Dehradun", title: "Work-charged employees", text: "Demand for regularisation and benefits" } },
    { date: "2015-06-01", area: "corr", status: "memo",
      hi: { when: "जून 2015", place: "सिडकुल", title: "सिडकुल भूमि पुनः आवंटन", text: "स्वतंत्र जाँच की माँग (आरोप; अंतिम निर्णय नहीं)" },
      en: { when: "Jun 2015", place: "SIDCUL", title: "SIDCUL land re-allotment", text: "Independent inquiry demanded (allegation; no final finding)" } },
    { date: "2015-05-01", area: "welfare", status: "closed",
      hi: { when: "मई 2015", place: "देहरादून", title: "खाद्य सुरक्षा पदयात्रा", text: "खाद्य सुरक्षा के हक़ लागू हों" },
      en: { when: "May 2015", place: "Dehradun", title: "Food-security march", text: "Enforce food-security entitlements" } },
    { date: "2014-12-02", area: "edu", status: "memo",
      hi: { when: "दिसंबर 2014", place: "विकासनगर", title: "सभावाला विद्यालय", text: "विद्यालय के उच्चीकरण के लिए SDM के माध्यम से CM को ज्ञापन" },
      en: { when: "Dec 2014", place: "Vikasnagar", title: "Sabhawala school", text: "Memorandum to the CM via the SDM to upgrade the school" } }
  ],

  /* ---------- news (url optional) ---------- */
  NEWS: [
    { date: "2026-12-22", url: "https://uttarakhandbolrahahai.com/jnta-ke-rghunath-kee-hunkar-laee-rang-gest-teechron-ka-mandey-25-hjar-se-bdhkr-35-hjar/",
      hi: { when: "22 दिसं. 2026", title: "जनता के रघुनाथ की हुंकार लाई रंग! गेस्ट टीचरों का मानदेय ₹25 हजार से बढ़कर ₹35 हजार", src: "उत्तराखंड बोल रहा है" },
      en: { when: "22 Dec 2026", title: "Guest teachers' honorarium raised from ₹25,000 to ₹35,000", src: "Uttarakhand Bol Raha Hai" } },
    { date: "2026-10-10", url: "",
      hi: { when: "अक्टू. 2026", title: "UPCL समान वेतन आदेश पर मोर्चा का बयान", src: "प्रेस विज्ञप्ति" },
      en: { when: "Oct 2026", title: "The Morcha's statement on UPCL's equal-pay order", src: "Press release" } },
    { date: "2026-08-20", url: "",
      hi: { when: "अग. 2026", title: "शक्ति नहर और UPNL समान वेतन पर पत्रकार-वार्ता", src: "प्रेस विज्ञप्ति" },
      en: { when: "Aug 2026", title: "Press conference on Shakti Canal and UPNL equal pay", src: "Press release" } },
    { date: "2026-05-15", url: "",
      hi: { when: "मई 2026", title: "RTE के लिए तहसील घेराव", src: "स्थानीय मीडिया" },
      en: { when: "May 2026", title: "Tehsil gherao for RTE", src: "Local media" } }
  ],

  /* ---------- photo gallery (8 per page). img: file name inside assets/gallery/ ---------- */
  GALLERY: [
    { img: "", hi: { when: "21 दिसंबर 2026", title: "अतिथि शिक्षकों की जीत", text: "मोर्चा की लंबी पैरवी के बाद शासनादेश जारी: मानदेय ₹25,000 से बढ़कर ₹35,000।" }, en: { when: "21 Dec 2026", title: "Guest teachers win", text: "After the Morcha's long campaign, a government order raised the honorarium from ₹25,000 to ₹35,000." } },
    { img: "", hi: { when: "22 दिसंबर 2026", title: "पत्रकार-वार्ता, विकासनगर", text: "नेगी जी बोले: शिक्षकों को वाजिब हक़ दिलाने की लड़ाई जारी रहेगी।" }, en: { when: "22 Dec 2026", title: "Press conference, Vikasnagar", text: "Negi said the fight for teachers' rightful dues will go on." } },
    { img: "", hi: { when: "", title: "गैस कांड: जेल से लौटने पर स्वागत", text: "मुआवज़े की लड़ाई में जेल गए नेगी जी का हज़ारों लोगों ने स्वागत किया।" }, en: { when: "", title: "Gas case: welcome after jail", text: "Thousands welcomed Negi, jailed in the fight for compensation." } },
    { img: "", hi: { when: "अक्टूबर 2026", title: "UPCL समान वेतन आदेश", text: "UPNL कर्मियों के समान वेतन का आदेश जारी, मोर्चा ने स्वागत किया।" }, en: { when: "Oct 2026", title: "UPCL equal-pay order", text: "An equal-pay order for UPNL staff was issued; the Morcha welcomed it." } },
    { img: "", hi: { when: "अगस्त 2026", title: "प्रधानमंत्री आवास योजना: तहसील घेराव", text: "चयन सूची में अनियमितताओं के विरोध में घेराव; ज़िलाधिकारी के नाम ज्ञापन एसडीएम को सौंपा।" }, en: { when: "Aug 2026", title: "PM housing scheme: tehsil gherao", text: "Gherao over irregularities in the selection list; memorandum to the DM handed to the SDM." } },
    { img: "", hi: { when: "अगस्त 2026", title: "शक्ति नहर और UPNL समान वेतन", text: "पत्रकार-वार्ता के बाद प्रमुख सचिव ने MD स्तर पर वार्ता का निर्देश दिया।" }, en: { when: "Aug 2026", title: "Shakti Canal and UPNL equal pay", text: "After a press conference, the Principal Secretary directed talks at MD level." } },
    { img: "", hi: { when: "2026", title: "पूर्व सैनिकों के साथ, डाकपत्थर", text: "समान कार्य-समान वेतन की माँग को मोर्चा ने अपनी लड़ाई बनाया।" }, en: { when: "2026", title: "With ex-servicemen, Dakpathar", text: "The Morcha took up the demand for equal pay for equal work." } },
    { img: "", hi: { when: "2026", title: "आंगनबाड़ी कार्यकर्ताओं ने किया अभिनंदन", text: "कई महीनों का बकाया मानदेय मिलने पर कार्यकर्ताओं ने नेगी जी का अभिनंदन किया।" }, en: { when: "2026", title: "Anganwadi workers' thanks", text: "Workers thanked Negi after months of unpaid honorarium were cleared." } },
    { img: "", hi: { when: "2026", title: "उप ज़िला चिकित्सालय के लिए घेराव", text: "विकासनगर अस्पताल में कार्डियोलॉजिस्ट और न्यूरोलॉजिस्ट की तैनाती की माँग।" }, en: { when: "2026", title: "Gherao for the sub-district hospital", text: "Demand for a cardiologist and neurologist at Vikasnagar hospital." } },
    { img: "", hi: { when: "मई 2026", title: "RTE के लिए तहसील घेराव", text: "RTE को कक्षा 12 तक बढ़ाने और निजी स्कूल कोटा की माँग।" }, en: { when: "May 2026", title: "Tehsil gherao for RTE", text: "Demand to extend RTE to Class XII and for the private-school quota." } },
    { img: "", hi: { when: "2026", title: "सहकारी बैंक भर्ती: तहसील घेराव", text: "भर्ती में अनियमितताओं पर कार्रवाई की माँग, राज्यपाल के नाम ज्ञापन।" }, en: { when: "2026", title: "Cooperative bank recruitment gherao", text: "Demand for action on recruitment irregularities; memorandum to the Governor." } },
    { img: "", hi: { when: "2026", title: "कानून व्यवस्था पर तहसील घेराव", text: "प्रदेश की कानून व्यवस्था पर मुख्यमंत्री के नाम ज्ञापन एसडीएम को सौंपा।" }, en: { when: "2026", title: "Gherao on law and order", text: "Memorandum to the CM on law and order, handed to the SDM." } },
    { img: "", hi: { when: "", title: "मिनिस्ट्रियल कर्मचारियों ने किया अभिनंदन", text: "दुर्गम क्षेत्र का लाभ मिलने पर सिंचाई विभाग के कर्मचारियों ने अभिनंदन किया।" }, en: { when: "", title: "Ministerial staff's thanks", text: "Irrigation department staff thanked the Morcha for the remote-area benefit." } },
    { img: "", hi: { when: "2016", title: "दिव्यांग पेंशन ₹2,000", text: "मोर्चा की माँग के बाद पेंशन ₹800 से बढ़कर ₹2,000।" }, en: { when: "2016", title: "Disability pension ₹2,000", text: "Pension raised from ₹800 to ₹2,000 after the Morcha's demand." } },
    { img: "", hi: { when: "सितंबर 2014", title: "बिजली बिल में फिक्स चार्ज का विरोध", text: "विकासनगर में UPCL के फिक्स चार्ज के ख़िलाफ़ प्रदर्शन।" }, en: { when: "Sep 2014", title: "Protest against fixed power charges", text: "Protest in Vikasnagar against UPCL's fixed charges." } },
    { img: "", hi: { when: "दिसंबर 2014", title: "सभावाला विद्यालय के लिए ज्ञापन", text: "विद्यालय के उच्चीकरण के लिए एसडीएम के माध्यम से मुख्यमंत्री को ज्ञापन।" }, en: { when: "Dec 2014", title: "Memorandum for Sabhawala school", text: "Memorandum to the CM via the SDM to upgrade the school." } }
  ]
};
