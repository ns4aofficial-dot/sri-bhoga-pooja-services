const WHATSAPP_NUMBER = "919148027836";

// Android Emulator backend address.
// 10.0.2.2 points from the Android Emulator to the Windows host computer.
// This is for emulator testing only; a real phone/production APK needs a public HTTPS backend URL.
const BACKEND_BASE_URL = "http://10.0.2.2:8000";

const BOOKING_API_URL =
    BACKEND_BASE_URL + "/api/bookings/create/";

const BOOKING_STATUS_PAGE = "booking-status.html";

const CUSTOMER_API_BASE =
    BACKEND_BASE_URL + "/api/users/";

const MY_BOOKINGS_API_URL =
    BACKEND_BASE_URL + "/api/bookings/my-bookings/";

const CUSTOMER_TOKEN_KEY = "poojaCustomerToken";


// ==========================================
// LANGUAGE TRANSLATIONS
// ==========================================

const translations = {

    en: {
        navHome: "Home",
        navAbout: "About",
        navServices: "Services",
        navBooking: "Book Pooja",
        navContact: "Contact",

        mantra: "ॐ NAMAH SHIVAYA",
        heroTitle: "Sri Bhoga Nanjundeshwara Swamy Pooja Services",
        heroSubtitle: "Performed by Shrayank Sharma",
        heroDescription: "Traditional Vedic Rituals | Devotion | Divine Blessings",

        exploreServices: "Explore Our Services",
        bookYourPooja: "Book Your Pooja",

        aboutTitle: "About Me",
        purohitName: "Shrayank Sharma – Purohit",
        aboutDescription: "I provide traditional Vedic pooja, homam and spiritual services with devotion and dedication in Bangalore.",
        serviceLocation: "Service Location:",

        servicesTitle: "Our Pooja Services",

        service1: "Gruhapravesham",
        service1Desc: "Housewarming Pooja and rituals.",
        service2: "Ganapathi Homam",
        service2Desc: "For removing obstacles and blessings.",
        service3: "Satyanarayana Pooja",
        service3Desc: "Traditional Satyanarayana Vratham.",
        service4: "Namakaranam",
        service4Desc: "Traditional naming ceremony.",
        service5: "Navagraha Shanti",
        service5Desc: "Navagraha Shanti rituals.",
        service6: "Ayushya Homam",
        service6Desc: "Prayers for health and long life.",
        service7: "Sarpa Shanti",
        service7Desc: "Traditional Sarpa Shanti rituals.",
        service8: "Rudra Abhishekam",
        service8Desc: "Lord Shiva Abhishekam.",
        service9: "Vrathams",
        service9Desc: "Gowri, Ganapathi and Varalakshmi Vrathams.",
        service10: "Vastu Homam and Pooja",
        service10Desc: "Traditional Vastu rituals.",
        service11: "Astrology",
        service11Desc: "Astrology consultation.",
        service12: "Mrityunjaya Homam",
        service12Desc: "Traditional Mrityunjaya Homam.",

        bookingTitle: "Book Your Pooja",
        bookingDescription: "Fill in your details to submit your pooja booking.",

        nameLabel: "Your Name *",
        phoneLabel: "Mobile Number *",
        serviceLabel: "Select Pooja *",
        selectService: "Select a service",
        dateLabel: "Preferred Date *",

        timeLabel: "Preferred Pooja Time (Optional)",
        hourPlaceholder: "Hour",
        minutePlaceholder: "Minutes",
        periodPlaceholder: "AM / PM",

        addressLabel: "Your Address in Bangalore *",
        requirementsLabel: "Additional Requirements",
        submitBooking: "Submit Booking",

        contactTitle: "Contact Us",
        contactDescription: "For pooja enquiries and appointment details, contact us.",
        whatsappButton: "Contact on WhatsApp",

        footerText: "All Rights Reserved.",

        error: "Please fill all required details.",
        phoneError: "Please enter a valid 10-digit mobile number.",
        timeError: "Please select hour, minutes and AM/PM, or leave all three blank.",

        contactMessage: "Namaste! I would like to enquire about Pooja services.",

        bookingSuccess: "Your booking has been submitted successfully!",
        bookingFailed: "Unable to submit booking. Please try again.",

        bookingMessage: "NEW POOJA BOOKING ENQUIRY",
        customerName: "Customer Name",
        mobileNumber: "Mobile Number",
        poojaService: "Pooja Service",
        preferredDate: "Preferred Date",
        preferredTime: "Preferred Time",
        customerAddress: "Address",
        additionalRequirements: "Additional Requirements",
        bookingId: "Booking ID",
        bookingStatus: "Booking Status",
        statusLink: "Check Booking Status",
        none: "Not specified",
        websiteEnquiry: "Booking enquiry from website.",
        submitting: "Submitting..."
    },


    te: {
        navHome: "హోమ్",
        navAbout: "మా గురించి",
        navServices: "పూజా సేవలు",
        navBooking: "పూజ బుకింగ్",
        navContact: "సంప్రదించండి",

        mantra: "ఓం నమః శివాయ",
        heroTitle: "శ్రీ భోగ నంజుండేశ్వర స్వామి పూజా సేవలు",
        heroSubtitle: "శ్రయాంక్ శర్మ గారిచే నిర్వహించబడును",
        heroDescription: "సాంప్రదాయ వేద క్రతువులు | భక్తి | దైవ ఆశీస్సులు",

        exploreServices: "మా సేవలను చూడండి",
        bookYourPooja: "మీ పూజను బుక్ చేసుకోండి",

        aboutTitle: "నా గురించి",
        purohitName: "శ్రయాంక్ శర్మ – పురోహితులు",
        aboutDescription: "బెంగళూరులో సాంప్రదాయ వేద పూజలు, హోమాలు మరియు ఆధ్యాత్మిక సేవలను భక్తి శ్రద్ధలతో నిర్వహిస్తున్నాను.",
        serviceLocation: "సేవా ప్రాంతం:",

        servicesTitle: "మా పూజా సేవలు",

        service1: "గృహప్రవేశం",
        service1Desc: "గృహప్రవేశ పూజ మరియు క్రతువులు.",
        service2: "గణపతి హోమం",
        service2Desc: "విఘ్న నివారణ మరియు శుభాశీస్సుల కోసం.",
        service3: "సత్యనారాయణ పూజ",
        service3Desc: "సాంప్రదాయ సత్యనారాయణ వ్రతం.",
        service4: "నామకరణం",
        service4Desc: "సాంప్రదాయ నామకరణ కార్యక్రమం.",
        service5: "నవగ్రహ శాంతి",
        service5Desc: "నవగ్రహ శాంతి క్రతువులు.",
        service6: "ఆయుష్య హోమం",
        service6Desc: "ఆరోగ్యం మరియు దీర్ఘాయుష్షు కోసం ప్రార్థనలు.",
        service7: "సర్ప శాంతి",
        service7Desc: "సాంప్రదాయ సర్ప శాంతి క్రతువులు.",
        service8: "రుద్రాభిషేకం",
        service8Desc: "పరమశివునికి అభిషేకం.",
        service9: "వ్రతాలు",
        service9Desc: "గౌరీ, గణపతి మరియు వరలక్ష్మీ వ్రతాలు.",
        service10: "వాస్తు హోమం మరియు పూజ",
        service10Desc: "సాంప్రదాయ వాస్తు క్రతువులు.",
        service11: "జ్యోతిష్యం",
        service11Desc: "జ్యోతిష్య సంప్రదింపులు.",
        service12: "మృత్యుంజయ హోమం",
        service12Desc: "సాంప్రదాయ మృత్యుంజయ హోమం.",

        bookingTitle: "మీ పూజను బుక్ చేసుకోండి",
        bookingDescription: "మీ పూజ బుకింగ్ సమర్పించడానికి వివరాలను నమోదు చేయండి.",

        nameLabel: "మీ పేరు *",
        phoneLabel: "మొబైల్ నంబర్ *",
        serviceLabel: "పూజను ఎంచుకోండి *",
        selectService: "సేవను ఎంచుకోండి",
        dateLabel: "మీకు అనుకూలమైన తేదీ *",

        timeLabel: "మీకు అనుకూలమైన పూజ సమయం (ఐచ్ఛికం)",
        hourPlaceholder: "గంట",
        minutePlaceholder: "నిమిషాలు",
        periodPlaceholder: "AM / PM",

        addressLabel: "బెంగళూరులో మీ చిరునామా *",
        requirementsLabel: "అదనపు వివరాలు",
        submitBooking: "బుకింగ్ సమర్పించండి",

        contactTitle: "మమ్మల్ని సంప్రదించండి",
        contactDescription: "పూజ వివరాలు మరియు అపాయింట్‌మెంట్ కోసం మమ్మల్ని సంప్రదించండి.",
        whatsappButton: "వాట్సాప్ ద్వారా సంప్రదించండి",

        footerText: "సర్వ హక్కులు ప్రత్యేకించబడ్డాయి.",

        error: "దయచేసి అవసరమైన వివరాలన్నీ నమోదు చేయండి.",
        phoneError: "దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
        timeError: "గంట, నిమిషాలు, AM/PM ఎంచుకోండి లేదా మూడింటినీ ఖాళీగా ఉంచండి.",

        contactMessage: "నమస్కారం! నాకు పూజా సేవల గురించి వివరాలు కావాలి.",

        bookingSuccess: "మీ పూజ బుకింగ్ విజయవంతంగా నమోదు చేయబడింది!",
        bookingFailed: "బుకింగ్ నమోదు కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",

        bookingMessage: "కొత్త పూజ బుకింగ్ విచారణ",
        customerName: "కస్టమర్ పేరు",
        mobileNumber: "మొబైల్ నంబర్",
        poojaService: "పూజా సేవ",
        preferredDate: "కావలసిన తేదీ",
        preferredTime: "కావలసిన సమయం",
        customerAddress: "చిరునామా",
        additionalRequirements: "అదనపు వివరాలు",
        bookingId: "బుకింగ్ ID",
        bookingStatus: "బుకింగ్ స్థితి",
        statusLink: "బుకింగ్ స్థితిని చూడండి",
        none: "పేర్కొనలేదు",
        websiteEnquiry: "వెబ్‌సైట్ ద్వారా వచ్చిన బుకింగ్ విచారణ.",
        submitting: "సమర్పిస్తోంది..."
    },


    kn: {
        navHome: "ಮುಖಪುಟ",
        navAbout: "ನಮ್ಮ ಬಗ್ಗೆ",
        navServices: "ಪೂಜಾ ಸೇವೆಗಳು",
        navBooking: "ಪೂಜೆ ಬುಕ್ಕಿಂಗ್",
        navContact: "ಸಂಪರ್ಕಿಸಿ",

        mantra: "ಓಂ ನಮಃ ಶಿವಾಯ",
        heroTitle: "ಶ್ರೀ ಭೋಗ ನಂಜುಂಡೇಶ್ವರ ಸ್ವಾಮಿ ಪೂಜಾ ಸೇವೆಗಳು",
        heroSubtitle: "ಶ್ರಯಾಂಕ್ ಶರ್ಮ ಅವರಿಂದ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ",
        heroDescription: "ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ವಿಧಿವಿಧಾನಗಳು | ಭಕ್ತಿ | ದೈವಿಕ ಆಶೀರ್ವಾದಗಳು",

        exploreServices: "ನಮ್ಮ ಸೇವೆಗಳನ್ನು ನೋಡಿ",
        bookYourPooja: "ನಿಮ್ಮ ಪೂಜೆಯನ್ನು ಬುಕ್ ಮಾಡಿ",

        aboutTitle: "ನನ್ನ ಬಗ್ಗೆ",
        purohitName: "ಶ್ರಯಾಂಕ್ ಶರ್ಮ – ಪುರೋಹಿತರು",
        aboutDescription: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಪೂಜೆ, ಹೋಮ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಸೇವೆಗಳನ್ನು ಭಕ್ತಿ ಮತ್ತು ಶ್ರದ್ಧೆಯಿಂದ ನೆರವೇರಿಸುತ್ತೇನೆ.",
        serviceLocation: "ಸೇವಾ ಸ್ಥಳ:",

        servicesTitle: "ನಮ್ಮ ಪೂಜಾ ಸೇವೆಗಳು",

        service1: "ಗೃಹಪ್ರವೇಶ",
        service1Desc: "ಗೃಹಪ್ರವೇಶ ಪೂಜೆ ಮತ್ತು ವಿಧಿವಿಧಾನಗಳು.",
        service2: "ಗಣಪತಿ ಹೋಮ",
        service2Desc: "ವಿಘ್ನ ನಿವಾರಣೆ ಮತ್ತು ಆಶೀರ್ವಾದಗಳಿಗಾಗಿ.",
        service3: "ಸತ್ಯನಾರಾಯಣ ಪೂಜೆ",
        service3Desc: "ಸಾಂಪ್ರದಾಯಿಕ ಸತ್ಯನಾರಾಯಣ ವ್ರತ.",
        service4: "ನಾಮಕರಣ",
        service4Desc: "ಸಾಂಪ್ರದಾಯಿಕ ನಾಮಕರಣ ಸಮಾರಂಭ.",
        service5: "ನವಗ್ರಹ ಶಾಂತಿ",
        service5Desc: "ನವಗ್ರಹ ಶಾಂತಿ ವಿಧಿವಿಧಾನಗಳು.",
        service6: "ಆಯುಷ್ಯ ಹೋಮ",
        service6Desc: "ಆರೋಗ್ಯ ಮತ್ತು ದೀರ್ಘಾಯುಷ್ಯಕ್ಕಾಗಿ ಪ್ರಾರ್ಥನೆ.",
        service7: "ಸರ್ಪ ಶಾಂತಿ",
        service7Desc: "ಸಾಂಪ್ರದಾಯಿಕ ಸರ್ಪ ಶಾಂತಿ ವಿಧಿವಿಧಾನಗಳು.",
        service8: "ರುದ್ರಾಭಿಷೇಕ",
        service8Desc: "ಶಿವನಿಗೆ ಅಭಿಷೇಕ.",
        service9: "ವ್ರತಗಳು",
        service9Desc: "ಗೌರಿ, ಗಣಪತಿ ಮತ್ತು ವರಲಕ್ಷ್ಮೀ ವ್ರತಗಳು.",
        service10: "ವಾಸ್ತು ಹೋಮ ಮತ್ತು ಪೂಜೆ",
        service10Desc: "ಸಾಂಪ್ರದಾಯಿಕ ವಾಸ್ತು ವಿಧಿವಿಧಾನಗಳು.",
        service11: "ಜ್ಯೋತಿಷ್ಯ",
        service11Desc: "ಜ್ಯೋತಿಷ್ಯ ಸಮಾಲೋಚನೆ.",
        service12: "ಮೃತ್ಯುಂಜಯ ಹೋಮ",
        service12Desc: "ಸಾಂಪ್ರದಾಯಿಕ ಮೃತ್ಯುಂಜಯ ಹೋಮ.",

        bookingTitle: "ನಿಮ್ಮ ಪೂಜೆಯನ್ನು ಬುಕ್ ಮಾಡಿ",
        bookingDescription: "ನಿಮ್ಮ ಪೂಜಾ ಬುಕ್ಕಿಂಗ್ ಸಲ್ಲಿಸಲು ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",

        nameLabel: "ನಿಮ್ಮ ಹೆಸರು *",
        phoneLabel: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *",
        serviceLabel: "ಪೂಜೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ *",
        selectService: "ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        dateLabel: "ನಿಮಗೆ ಅನುಕೂಲವಾದ ದಿನಾಂಕ *",

        timeLabel: "ನಿಮಗೆ ಅನುಕೂಲವಾದ ಪೂಜೆಯ ಸಮಯ (ಐಚ್ಛಿಕ)",
        hourPlaceholder: "ಗಂಟೆ",
        minutePlaceholder: "ನಿಮಿಷ",
        periodPlaceholder: "AM / PM",

        addressLabel: "ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಿಮ್ಮ ವಿಳಾಸ *",
        requirementsLabel: "ಹೆಚ್ಚುವರಿ ವಿವರಗಳು",
        submitBooking: "ಬುಕ್ಕಿಂಗ್ ಸಲ್ಲಿಸಿ",

        contactTitle: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
        contactDescription: "ಪೂಜೆಯ ವಿಚಾರಣೆ ಮತ್ತು ಸಮಯ ನಿಗದಿಗಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        whatsappButton: "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ",

        footerText: "ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",

        error: "ದಯವಿಟ್ಟು ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
        phoneError: "ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
        timeError: "ಗಂಟೆ, ನಿಮಿಷ ಮತ್ತು AM/PM ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಮೂರನ್ನೂ ಖಾಲಿ ಬಿಡಿ.",

        contactMessage: "ನಮಸ್ಕಾರ! ನನಗೆ ಪೂಜಾ ಸೇವೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.",

        bookingSuccess: "ನಿಮ್ಮ ಪೂಜಾ ಬುಕ್ಕಿಂಗ್ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
        bookingFailed: "ಬುಕ್ಕಿಂಗ್ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

        bookingMessage: "ಹೊಸ ಪೂಜಾ ಬುಕ್ಕಿಂಗ್ ವಿಚಾರಣೆ",
        customerName: "ಗ್ರಾಹಕರ ಹೆಸರು",
        mobileNumber: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        poojaService: "ಪೂಜಾ ಸೇವೆ",
        preferredDate: "ಆದ್ಯತೆಯ ದಿನಾಂಕ",
        preferredTime: "ಆದ್ಯತೆಯ ಸಮಯ",
        customerAddress: "ವಿಳಾಸ",
        additionalRequirements: "ಹೆಚ್ಚುವರಿ ವಿವರಗಳು",
        bookingId: "ಬುಕಿಂಗ್ ID",
        bookingStatus: "ಬುಕಿಂಗ್ ಸ್ಥಿತಿ",
        statusLink: "ಬುಕಿಂಗ್ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ",
        none: "ನಮೂದಿಸಿಲ್ಲ",
        websiteEnquiry: "ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಬಂದ ಬುಕ್ಕಿಂಗ್ ವಿಚಾರಣೆ.",
        submitting: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ..."
    }

};


// ==========================================
// SERVICE NAME TRANSLATIONS
// ==========================================

const serviceNames = {

    "Gruhapravesham": {
        te: "గృహప్రవేశం",
        kn: "ಗೃಹಪ್ರವೇಶ"
    },

    "Ganapathi Homam": {
        te: "గణపతి హోమం",
        kn: "ಗಣಪತಿ ಹೋಮ"
    },

    "Satyanarayana Pooja": {
        te: "సత్యనారాయణ పూజ",
        kn: "ಸತ್ಯನಾರಾಯಣ ಪೂಜೆ"
    },

    "Namakaranam": {
        te: "నామకరణం",
        kn: "ನಾಮಕರಣ"
    },

    "Navagraha Shanti": {
        te: "నవగ్రహ శాంతి",
        kn: "ನವಗ್ರಹ ಶಾಂತಿ"
    },

    "Ayushya Homam": {
        te: "ఆయుష్య హోమం",
        kn: "ಆಯುಷ್ಯ ಹೋಮ"
    },

    "Sarpa Shanti": {
        te: "సర్ప శాంతి",
        kn: "ಸರ್ಪ ಶಾಂತಿ"
    },

    "Rudra Abhishekam": {
        te: "రుద్రాభిషేకం",
        kn: "ರುದ್ರಾಭಿಷೇಕ"
    },

    "Vrathams": {
        te: "వ్రతాలు",
        kn: "ವ್ರತಗಳು"
    },

    "Vastu Homam and Pooja": {
        te: "వాస్తు హోమం మరియు పూజ",
        kn: "ವಾಸ್ತು ಹೋಮ ಮತ್ತು ಪೂಜೆ"
    },

    "Astrology": {
        te: "జ్యోతిష్యం",
        kn: "ಜ್ಯೋತಿಷ್ಯ"
    },

    "Mrityunjaya Homam": {
        te: "మృత్యుంజయ హోమం",
        kn: "ಮೃತ್ಯುಂಜಯ ಹೋಮ"
    }

};


// ==========================================
// ACCOUNT TRANSLATIONS
// ==========================================

const accountTranslations = {

    en: {
        navAccount: "Account",
        loginTitle: "Customer Login",
        loginPrompt: "Login or create an account to book a pooja.",
        loginTab: "Login",
        registerTab: "Create Account",
        passwordLabel: "Password *",
        emailLabel: "Email (Optional)",
        loginButton: "Login",
        registerButton: "Create Account",
        logoutButton: "Logout",
        welcomeLabel: "Welcome",
        refreshBookings: "Refresh My Bookings",
        myBookingsTitle: "My Bookings",
        bookingLoginRequired: "Please login to access the booking form.",
        loginSuccess: "Login successful.",
        registerSuccess: "Account created successfully. You are now logged in.",
        logoutSuccess: "You have been logged out.",
        authFailed: "Unable to authenticate. Please check your details.",
        registerFailed: "Registration failed. Please check your details.",
        noBookings: "You have no bookings yet.",
        historyFailed: "Unable to load your bookings.",
        bookingIdLabel: "Booking ID",
        serviceLabelHistory: "Pooja",
        dateLabelHistory: "Date",
        timeLabelHistory: "Time",
        statusLabelHistory: "Status",
        addressLabelHistory: "Address"
    },

    te: {
        navAccount: "ఖాతా",
        loginTitle: "కస్టమర్ లాగిన్",
        loginPrompt: "పూజ బుక్ చేయడానికి లాగిన్ అవ్వండి లేదా ఖాతా సృష్టించండి.",
        loginTab: "లాగిన్",
        registerTab: "ఖాతా సృష్టించండి",
        passwordLabel: "పాస్‌వర్డ్ *",
        emailLabel: "ఈమెయిల్ (ఐచ్ఛికం)",
        loginButton: "లాగిన్",
        registerButton: "ఖాతా సృష్టించండి",
        logoutButton: "లాగౌట్",
        welcomeLabel: "స్వాగతం",
        refreshBookings: "నా బుకింగ్‌లను రిఫ్రెష్ చేయండి",
        myBookingsTitle: "నా బుకింగ్‌లు",
        bookingLoginRequired: "బుకింగ్ ఫారమ్ ఉపయోగించడానికి ముందుగా లాగిన్ అవ్వండి.",
        loginSuccess: "లాగిన్ విజయవంతమైంది.",
        registerSuccess: "ఖాతా విజయవంతంగా సృష్టించబడింది. మీరు లాగిన్ అయ్యారు.",
        logoutSuccess: "మీరు లాగౌట్ అయ్యారు.",
        authFailed: "వివరాలు సరిచూసి మళ్లీ ప్రయత్నించండి.",
        registerFailed: "రిజిస్ట్రేషన్ కాలేదు. వివరాలు సరిచూడండి.",
        noBookings: "ఇంకా బుకింగ్‌లు లేవు.",
        historyFailed: "బుకింగ్‌లను లోడ్ చేయలేకపోయాము.",
        bookingIdLabel: "బుకింగ్ ID",
        serviceLabelHistory: "పూజ",
        dateLabelHistory: "తేదీ",
        timeLabelHistory: "సమయం",
        statusLabelHistory: "స్థితి",
        addressLabelHistory: "చిరునామా"
    },

    kn: {
        navAccount: "ಖಾತೆ",
        loginTitle: "ಗ್ರಾಹಕರ ಲಾಗಿನ್",
        loginPrompt: "ಪೂಜೆ ಬುಕ್ ಮಾಡಲು ಲಾಗಿನ್ ಆಗಿ ಅಥವಾ ಖಾತೆ ರಚಿಸಿ.",
        loginTab: "ಲಾಗಿನ್",
        registerTab: "ಖಾತೆ ರಚಿಸಿ",
        passwordLabel: "ಪಾಸ್‌ವರ್ಡ್ *",
        emailLabel: "ಇಮೇಲ್ (ಐಚ್ಛಿಕ)",
        loginButton: "ಲಾಗಿನ್",
        registerButton: "ಖಾತೆ ರಚಿಸಿ",
        logoutButton: "ಲಾಗೌಟ್",
        welcomeLabel: "ಸ್ವಾಗತ",
        refreshBookings: "ನನ್ನ ಬುಕ್ಕಿಂಗ್‌ಗಳನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ",
        myBookingsTitle: "ನನ್ನ ಬುಕ್ಕಿಂಗ್‌ಗಳು",
        bookingLoginRequired: "ಬುಕ್ಕಿಂಗ್ ಫಾರ್ಮ್ ಬಳಸಲು ಮೊದಲು ಲಾಗಿನ್ ಆಗಿ.",
        loginSuccess: "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಗಿದೆ.",
        registerSuccess: "ಖಾತೆ ರಚಿಸಲಾಗಿದೆ. ನೀವು ಈಗ ಲಾಗಿನ್ ಆಗಿದ್ದೀರಿ.",
        logoutSuccess: "ನೀವು ಲಾಗೌಟ್ ಆಗಿದ್ದೀರಿ.",
        authFailed: "ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        registerFailed: "ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ. ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
        noBookings: "ಇನ್ನೂ ಯಾವುದೇ ಬುಕ್ಕಿಂಗ್‌ಗಳಿಲ್ಲ.",
        historyFailed: "ಬುಕ್ಕಿಂಗ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
        bookingIdLabel: "ಬುಕಿಂಗ್ ID",
        serviceLabelHistory: "ಪೂಜೆ",
        dateLabelHistory: "ದಿನಾಂಕ",
        timeLabelHistory: "ಸಮಯ",
        statusLabelHistory: "ಸ್ಥಿತಿ",
        addressLabelHistory: "ವಿಳಾಸ"
    }

};


// ==========================================
// CHANGE WEBSITE LANGUAGE
// ==========================================

function setLanguage(language) {

    const selectedLanguage = translations[language];

    if (!selectedLanguage) return;

    document.querySelectorAll("[data-i18n]").forEach(function (element) {

        const key = element.getAttribute("data-i18n");

        if (selectedLanguage[key]) {
            element.textContent = selectedLanguage[key];
        }

    });

    updateAccountLanguage(language);

    document.documentElement.lang = language;

    localStorage.setItem("websiteLanguage", language);
}


function updateAccountLanguage(language) {

    const words =
        accountTranslations[language] || accountTranslations.en;

    document.querySelectorAll("[data-account-i18n]").forEach(function (element) {

        const key = element.getAttribute("data-account-i18n");

        if (words[key]) {
            element.textContent = words[key];
        }

    });

}


// ==========================================
// CUSTOMER TOKEN
// ==========================================

function getCustomerToken() {
    return sessionStorage.getItem(CUSTOMER_TOKEN_KEY);
}


// ==========================================
// ACCOUNT MESSAGES
// ==========================================

function showAccountMessage(message, isError = false) {

    const notice = document.getElementById("accountNotice");

    notice.textContent = message;

    notice.style.color = isError ? "#a32121" : "#28643b";
}


// ==========================================
// SHOW LOGIN FORM
// ==========================================

function showLoginForm() {

    document.getElementById("customerLoginForm").hidden = false;

    document.getElementById("customerRegisterForm").hidden = true;

    const language =
        localStorage.getItem("websiteLanguage") || "en";

    document.getElementById("authHeading").textContent =
        accountTranslations[language].loginTitle;

    showAccountMessage("");
}


// ==========================================
// SHOW REGISTER FORM
// ==========================================

function showRegisterForm() {

    document.getElementById("customerLoginForm").hidden = true;

    document.getElementById("customerRegisterForm").hidden = false;

    const language =
        localStorage.getItem("websiteLanguage") || "en";

    document.getElementById("authHeading").textContent =
        accountTranslations[language].registerTab;

    showAccountMessage("");
}


// ==========================================
// CUSTOMER LOGIN SUCCESS
// ==========================================

function setCustomerLoggedIn(customer) {

    document.getElementById("authForms").hidden = true;

    document.getElementById("customerDashboard").hidden = false;

    document.getElementById("bookingForm").hidden = false;

    document.getElementById("bookingLoginNotice").hidden = true;

    document.getElementById("myBookingsPanel").hidden = false;

    document.getElementById("loggedInCustomerName").textContent =
        customer.name || customer.first_name || "";

    document.getElementById("loggedInCustomerPhone").textContent =
        customer.phone || "";

    document.getElementById("customerName").value =
        customer.name || customer.first_name || "";

    document.getElementById("customerPhone").value =
        customer.phone || "";

    loadCustomerBookings();
}


// ==========================================
// CUSTOMER LOGOUT UI
// ==========================================

function setCustomerLoggedOut() {

    document.getElementById("authForms").hidden = false;

    document.getElementById("customerDashboard").hidden = true;

    document.getElementById("bookingForm").hidden = true;

    document.getElementById("bookingLoginNotice").hidden = false;

    document.getElementById("myBookingsPanel").hidden = true;

    document.getElementById("myBookingsList").replaceChildren();

    document.getElementById("customerName").value = "";

    document.getElementById("customerPhone").value = "";

    showLoginForm();
}


// ==========================================
// CUSTOMER LOGIN API
// ==========================================

async function loginCustomer(phone, password) {

    const response = await fetch(CUSTOMER_API_BASE + "login/", {

        method: "POST",

        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },

        body: JSON.stringify({
            phone: phone,
            password: password
        })

    });

    const result = await response.json();

    if (!response.ok || !result.token) {
        throw new Error(
            result.error || result.detail || "Login failed."
        );
    }

    sessionStorage.setItem(
        CUSTOMER_TOKEN_KEY,
        result.token
    );

    setCustomerLoggedIn(result.customer);

    return result;
}


// ==========================================
// RESTORE CUSTOMER SESSION
// ==========================================

async function restoreCustomerSession() {

    const token = getCustomerToken();

    if (!token) {
        setCustomerLoggedOut();
        return;
    }

    try {

        const response = await fetch(
            CUSTOMER_API_BASE + "profile/",
            {
                headers: {
                    "Accept": "application/json",
                    "Authorization": "Token " + token
                }
            }
        );

        if (!response.ok) {
            throw new Error("Session expired.");
        }

        const customer = await response.json();

        setCustomerLoggedIn(customer);

    } catch (error) {

        sessionStorage.removeItem(CUSTOMER_TOKEN_KEY);

        setCustomerLoggedOut();

    }
}


// ==========================================
// CUSTOMER ACCOUNT INITIALIZATION
// ==========================================

function initializeCustomerAccount() {

    const loginForm =
        document.getElementById("customerLoginForm");

    const registerForm =
        document.getElementById("customerRegisterForm");


    document.getElementById("showLoginButton")
        .addEventListener("click", showLoginForm);


    document.getElementById("showRegisterButton")
        .addEventListener("click", showRegisterForm);


    document.getElementById("refreshBookingsButton")
        .addEventListener("click", loadCustomerBookings);


    // LOGIN SUBMIT
    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const phone =
            document.getElementById("loginPhone").value.trim();

        const password =
            document.getElementById("loginPassword").value;


        if (!/^[0-9]{10}$/.test(phone)) {

            showAccountMessage(
                "Enter a valid 10-digit mobile number.",
                true
            );

            return;
        }


        try {

            await loginCustomer(phone, password);

            loginForm.reset();

            const language =
                localStorage.getItem("websiteLanguage") || "en";

            showAccountMessage(
                accountTranslations[language].loginSuccess
            );

        } catch (error) {

            showAccountMessage(error.message, true);

        }

    });


    // REGISTER SUBMIT
    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name =
            document.getElementById("registerName").value.trim();

        const email =
            document.getElementById("registerEmail").value.trim();

        const phone =
            document.getElementById("registerPhone").value.trim();

        const password =
            document.getElementById("registerPassword").value;


        if (!name || !/^[0-9]{10}$/.test(phone) || password.length < 8) {

            showAccountMessage(
                "Enter your name, valid 10-digit phone number and password of at least 8 characters.",
                true
            );

            return;
        }


        try {

            const response = await fetch(
                CUSTOMER_API_BASE + "register/",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify({
                        first_name: name,
                        email: email,
                        phone: phone,
                        password: password
                    })
                }
            );


            const result = await response.json();


            if (!response.ok) {

                const firstError =
                    Object.values(result).flat()[0];

                throw new Error(
                    firstError || "Registration failed."
                );

            }


            // Automatically login after registration
            await loginCustomer(phone, password);

            registerForm.reset();

            const language =
                localStorage.getItem("websiteLanguage") || "en";

            showAccountMessage(
                accountTranslations[language].registerSuccess
            );

        } catch (error) {

            showAccountMessage(error.message, true);

        }

    });


    // LOGOUT
    document.getElementById("logoutButton")
        .addEventListener("click", async function () {

            const token = getCustomerToken();

            try {

                if (token) {

                    await fetch(
                        CUSTOMER_API_BASE + "logout/",
                        {
                            method: "POST",

                            headers: {
                                "Authorization": "Token " + token,
                                "Accept": "application/json"
                            }
                        }
                    );

                }

            } finally {

                sessionStorage.removeItem(CUSTOMER_TOKEN_KEY);

                setCustomerLoggedOut();

                const language =
                    localStorage.getItem("websiteLanguage") || "en";

                showAccountMessage(
                    accountTranslations[language].logoutSuccess
                );

            }

        });


    restoreCustomerSession();

}


// ==========================================
// CUSTOMER BOOKING HISTORY
// ==========================================

async function loadCustomerBookings() {

    const token = getCustomerToken();

    const list =
        document.getElementById("myBookingsList");

    const language =
        localStorage.getItem("websiteLanguage") || "en";

    const words =
        accountTranslations[language] || accountTranslations.en;


    if (!token) return;


    list.textContent = "Loading...";


    try {

        const response = await fetch(
            MY_BOOKINGS_API_URL,
            {
                headers: {
                    "Accept": "application/json",
                    "Authorization": "Token " + token
                }
            }
        );


        if (!response.ok) {
            throw new Error("Unable to load bookings.");
        }


        const bookings = await response.json();

        list.replaceChildren();


        if (!Array.isArray(bookings) || bookings.length === 0) {

            list.textContent = words.noBookings;

            return;
        }


        bookings.forEach(function (booking) {

            const card = document.createElement("div");

            card.className = "booking-history-item";


            const rows = [

                [words.bookingIdLabel, booking.booking_id],

                [words.serviceLabelHistory, booking.pooja_service],

                [words.dateLabelHistory, booking.pooja_date],

                [
                    words.timeLabelHistory,
                    booking.pooja_time || "Not specified"
                ],

                [words.statusLabelHistory, booking.status],

                [words.addressLabelHistory, booking.customer_address]

            ];


            rows.forEach(function (row) {

                const line = document.createElement("p");

                const strong = document.createElement("strong");

                strong.textContent = row[0] + ": ";

                line.appendChild(strong);

                line.appendChild(
                    document.createTextNode(
                        row[1] == null ? "" : String(row[1])
                    )
                );

                card.appendChild(line);

            });


            list.appendChild(card);

        });


    } catch (error) {

        list.textContent = words.historyFailed;

        console.error(
            "Customer booking history error:",
            error
        );

    }

}


// ==========================================
// WEBSITE INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Prevent past-date bookings
    const dateInput =
        document.getElementById("poojaDate");


    if (dateInput) {

        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;

    }


    // Generate minutes 00 to 59
    const minuteSelect =
        document.getElementById("poojaMinute");


    if (minuteSelect) {

        for (let i = 0; i <= 59; i++) {

            const option = document.createElement("option");

            option.value = String(i).padStart(2, "0");

            option.textContent = String(i).padStart(2, "0");

            minuteSelect.appendChild(option);

        }

    }


    // Current year
    const yearElement =
        document.getElementById("currentYear");


    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // Restore language
    const savedLanguage =
        localStorage.getItem("websiteLanguage") || "en";

    const languageSelector =
        document.getElementById("languageSelector");


    if (languageSelector) {

        languageSelector.value = savedLanguage;

        setLanguage(savedLanguage);

    }


    initializeCustomerAccount();

    updateAccountLanguage(savedLanguage);

    console.log("Website loaded successfully!");

});


// ==========================================
// OPEN WHATSAPP CONTACT
// ==========================================

function contactWhatsApp() {

    const language =
        localStorage.getItem("websiteLanguage") || "en";

    const text =
        translations[language] || translations.en;


    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(text.contactMessage);


    window.open(whatsappURL, "_blank");

}


// ==========================================
// BOOKING FORM SUBMISSION
// DJANGO + WHATSAPP
// ==========================================

async function submitBooking(event) {

    event.preventDefault();


    // Login protection
    if (!getCustomerToken()) {

        alert("Please login before submitting a booking.");

        setCustomerLoggedOut();

        return;
    }


    const language =
        localStorage.getItem("websiteLanguage") || "en";

    const text =
        translations[language] || translations.en;


    const form = event.target;

    const submitButton =
        form.querySelector('button[type="submit"]');


    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const service =
        document.getElementById("poojaService").value;

    const date =
        document.getElementById("poojaDate").value;


    const hour =
        document.getElementById("poojaHour").value;

    const minute =
        document.getElementById("poojaMinute").value;

    const period =
        document.getElementById("poojaPeriod").value;


    const address =
        document.getElementById("customerAddress").value.trim();

    const requirements =
        document.getElementById("requirements").value.trim();


    // Required field validation
    if (!name || !phone || !service || !date || !address) {

        alert(text.error);

        return;
    }


    // Mobile number validation
    if (!/^[0-9]{10}$/.test(phone)) {

        alert(text.phoneError);

        return;
    }


    // Optional time validation
    const timeParts = [hour, minute, period];

    const selectedTimeParts =
        timeParts.filter(value => value !== "").length;


    if (selectedTimeParts !== 0 && selectedTimeParts !== 3) {

        alert(text.timeError);

        return;
    }


    // Convert 12-hour time to 24-hour time
    let apiTime = null;

    let displayTime = text.none;


    if (selectedTimeParts === 3) {

        let hour24 = parseInt(hour, 10);


        if (period === "AM" && hour24 === 12) {

            hour24 = 0;

        } else if (period === "PM" && hour24 !== 12) {

            hour24 += 12;

        }


        apiTime =
            String(hour24).padStart(2, "0") +
            ":" +
            minute;


        displayTime =
            hour.padStart(2, "0") +
            ":" +
            minute +
            " " +
            period;

    }


    if (submitButton.disabled) return;


    // Booking data
    const bookingData = {

        customer_name: name,

        customer_phone: phone,

        pooja_service: service,

        pooja_date: date,

        pooja_time: apiTime,

        customer_address: address,

        requirements: requirements

    };


    const originalButtonText =
        submitButton.textContent;


    submitButton.disabled = true;

    submitButton.textContent = text.submitting;


    try {

        const response = await fetch(
            BOOKING_API_URL,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": "Token " + getCustomerToken()
                },

                body: JSON.stringify(bookingData)
            }
        );


        const result = await response.json();


        if (!response.ok) {

            if (response.status === 401) {

                sessionStorage.removeItem(CUSTOMER_TOKEN_KEY);

                setCustomerLoggedOut();

                throw new Error(
                    "Your login session expired. Please login again."
                );

            }


            let errorMessage = text.bookingFailed;


            if (result.customer_name) {
                errorMessage = result.customer_name.join("\n");

            } else if (result.customer_phone) {
                errorMessage = result.customer_phone.join("\n");

            } else if (result.pooja_service) {
                errorMessage = result.pooja_service.join("\n");

            } else if (result.pooja_date) {
                errorMessage = result.pooja_date.join("\n");

            } else if (result.pooja_time) {
                errorMessage = result.pooja_time.join("\n");

            } else if (result.customer_address) {
                errorMessage = result.customer_address.join("\n");

            } else if (result.non_field_errors) {
                errorMessage = result.non_field_errors.join("\n");
            }


            throw new Error(errorMessage);

        }


        // Translate service name
        const translatedService =
            language !== "en" && serviceNames[service]
                ? serviceNames[service][language]
                : service;


        // WhatsApp booking message
        const message =

            text.bookingMessage + "\n\n" +

            text.bookingId + ": " + result.booking_id + "\n" +

            text.customerName + ": " + name + "\n" +

            text.mobileNumber + ": " + phone + "\n" +

            text.poojaService + ": " + translatedService + "\n" +

            text.preferredDate + ": " + date + "\n" +

            text.preferredTime + ": " + displayTime + "\n" +

            text.customerAddress + ": " + address + "\n" +

            text.additionalRequirements + ": " +
            (requirements || text.none) + "\n\n" +

            text.websiteEnquiry + "\n\n" +

            text.statusLink + ": " +

            window.location.origin + "/" + BOOKING_STATUS_PAGE;


        const whatsappURL =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(message);


        // Booking success
        alert(
            text.bookingSuccess +
            "\n\n" +
            text.bookingId + ": " + result.booking_id +
            "\n" +
            text.bookingStatus + ": " + result.status
        );


        // Open WhatsApp
        window.open(whatsappURL, "_blank");


        // Reset booking form
        form.reset();


        // Restore customer details
        document.getElementById("customerName").value =
            document.getElementById("loggedInCustomerName").textContent;

        document.getElementById("customerPhone").value =
            document.getElementById("loggedInCustomerPhone").textContent;


        // Refresh booking history
        loadCustomerBookings();


    } catch (error) {

        console.error("Booking API Error:", error);


        if (error instanceof TypeError) {

            alert(
                text.bookingFailed +
                "\n\nPlease check whether the backend server is running."
            );

        } else {

            alert(error.message || text.bookingFailed);

        }


    } finally {

        submitButton.disabled = false;

        submitButton.textContent = originalButtonText;

    }

}


// ==========================================
// NAVIGATION
// ==========================================

document.querySelectorAll("nav a").forEach(function (link) {

    link.addEventListener("click", function () {

        console.log("Navigation clicked");

    });

});


// ==========================================
// WEBSITE INFORMATION
// ==========================================

console.log("----------------------------------");
console.log("Sri Bhoga Nanjundeshwara Swamy");
console.log("Website loaded successfully");
console.log("Developer: Shrayank Sharma");
console.log("WhatsApp: " + WHATSAPP_NUMBER);
console.log("Languages: English, Telugu, Kannada");
console.log("Backend: Django REST Framework");
console.log("Customer Login Enabled");
console.log("Customer Booking History Enabled");
console.log("12-hour AM/PM booking time enabled");
console.log("----------------------------------");