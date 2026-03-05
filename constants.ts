export const translations = {
  en: {
    // General
    backToDashboard: 'Back to Dashboard',

    // Login Page
    login: {
      title: 'Welcome to Arogya Mitra',
      subtitle: 'Sign in to access your health dashboard.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: '••••••••',
      button: 'Login',
      error: 'Please enter both email and password.',
      noAccount: "Don't have an account?",
      signUpLink: 'Sign Up',
    },

    // Sign Up Page
    signup: {
      title: 'Create your Account',
      subtitle: 'Join Arogya Mitra to manage your health.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Ravi Kumar',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      passwordLabel: 'Password',
      passwordPlaceholder: '••••••••',
      confirmPasswordLabel: 'Confirm Password',
      passwordMismatch: 'Passwords do not match.',
      allFieldsRequired: 'Please fill in all fields.',
      button: 'Create Account',
      hasAccount: 'Already have an account?',
      loginLink: 'Login',
    },

    // Dashboard
    dashboard: {
      welcome: 'Welcome back, {name}!',
      subtitle: 'How can we help you today?',
      logout: 'Logout',
    },

    // Feature Cards
    features: {
      symptomChecker: { title: 'Symptom Checker', desc: 'Analyze your symptoms with our AI assistant.' },
      findPharmacies: { title: 'Find Pharmacies', desc: 'Locate nearby pharmacies for your needs.' },
      medicineScanner: { title: 'Medicine Scanner', desc: 'Scan your medicine to get instant information.' },
      bookAppointment: { title: 'Book Appointment', desc: 'Schedule a consultation with a specialist.' },
      medicineDelivery: { title: 'Medicine Delivery', desc: 'Order medicines from your prescription.' },
      appointmentHistory: { title: 'Appointment History', desc: 'View your past and upcoming appointments.' },
      videoConsult: { title: 'Video Consultation', desc: 'Consult with a doctor via video call.' },
    },

    // Symptom Checker
    symptomChecker: {
      title: 'AI Symptom Checker',
      placeholder: 'Describe your symptoms... e.g., "I have a headache, fever, and a sore throat."',
      button: 'Analyze Symptoms',
      analyzing: 'Analyzing...',
      noSymptoms: 'Please describe your symptoms.',
      results: 'AI Analysis Results',
      potentialConditions: 'Potential Conditions',
      severity: 'Severity',
      specialist: 'Recommended Specialist',
      firstAid: 'Self-Care Advice',
      disclaimerTitle: 'Disclaimer',
      error: 'Failed to analyze symptoms. The AI service may be temporarily unavailable.',
    },
    
    // Pharmacies
    pharmacies: {
        title: 'Nearby Pharmacies',
        findNearbyTitle: 'Find Pharmacies Near You',
        findNearbyDesc: 'Allow location access to find pharmacies in your area.',
        findButton: 'Use My Location',
        loading: 'Finding your location and searching for pharmacies...',
        errorTitle: 'Could Not Find Pharmacies',
        retryButton: 'Try Again',
        geolocationNotSupported: 'Geolocation is not supported by your browser.',
        permissionDenied: 'Location permission was denied. Please enable it in your browser settings.',
        positionUnavailable: 'Your location information is unavailable.',
        timeout: 'The request to get your location timed out.',
        unknownError: 'An unknown error occurred while getting your location.',
    },
    
    // Medicine Scanner
    medicineScanner: {
        title: 'Medicine Scanner',
        uploadPrompt: 'Tap here to select or take a photo',
        scanButton: 'Analyze Medicine',
        analyzing: 'Analyzing...',
        noImageError: 'Please select an image first.',
        results: 'Medicine Information',
        name: 'Medicine Name',
        uses: 'Primary Uses',
        sideEffects: 'Common Side Effects',
        dosage: 'Dosage Information',
        warnings: 'Important Warnings',
        disclaimerTitle: 'Important Disclaimer',
        error: 'Failed to identify medicine from the image. The AI service may be unavailable or the image may be unclear.',
    },
    
    // Appointment Booking
    appointmentBooking: {
        title: 'Book an Appointment',
        step1Title: 'Select a Doctor',
        bookByPhoneTitle: 'Prefer to book by phone?',
        bookByPhoneDesc: 'Call or WhatsApp us to schedule your appointment.',
        callButton: 'Call to Book',
        whatsappButton: 'WhatsApp to Book',
        orDivider: 'OR BOOK ONLINE BELOW',
        viewAvailability: 'View Availability',
        step2Title: 'Select a Date & Time',
        changeDoctor: 'Change Doctor',
        selectDate: 'Select a Date',
        availableSlots: 'Available Slots on',
        noSlots: 'No slots available for this date.',
        step3Title: 'Confirm Your Appointment',
        confirmingFor: 'You are booking an appointment with',
        on: 'on',
        at: 'at',
        reasonLabel: 'Reason for Visit (Optional)',
        reasonPlaceholder: 'e.g., General checkup, flu symptoms...',
        confirmButton: 'Confirm Appointment',
        booking: 'Booking...',
        successTitle: 'Appointment Booked!',
        successMessage: 'Your appointment has been successfully scheduled. You will receive a confirmation shortly.',
        bookAnother: 'Book Another Appointment',
    },

    // Medicine Delivery
    medicineDelivery: {
      title: 'Medicine Delivery',
      myOrders: 'My Delivery Orders',
      newRequest: 'New Delivery Request',
      noOrders: "You haven't placed any delivery orders yet.",
      orderId: 'Order ID',
      pharmacy: 'Pharmacy',
      date: 'Date',
      // Statuses
      pending: 'Pending',
      confirmed: 'Confirmed',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
      // Form
      formTitle: 'New Medicine Delivery Request',
      step1: '1. Upload Prescription',
      uploadPrompt: 'Tap to upload a photo of your prescription',
      noPrescriptionError: 'Please upload a prescription image.',
      noAddressError: 'Please enter a delivery address.',
      noPharmacyError: 'Please select a pharmacy.',
      addressLabel: '2. Confirm Delivery Address',
      pharmacyLabel: '3. Select a Pharmacy',
      selectPharmacy: 'Choose a pharmacy...',
      submitRequest: 'Submit Delivery Request',
      submitting: 'Submitting...',
      // Success
      successTitle: 'Request Received!',
      successMessage: 'Your medicine delivery request has been placed. You can track its status in your orders list.',
      viewOrders: 'View My Orders',
    },

    // Appointment History
    appointmentHistory: {
      title: 'Appointment History',
      noAppointments: "You don't have any appointments scheduled.",
      reason: 'Reason',
      upcoming: 'Upcoming Appointments',
      past: 'Past Appointments',
    },
    appointmentStatus: {
      scheduled: 'Scheduled',
      completed: 'Completed',
      cancelled: 'Cancelled',
    },

    // Video Consultation
    videoConsult: {
      title: 'Video Consultation',
      comingSoonTitle: 'Video Consultations are Coming Soon!',
      comingSoonDesc: 'We are working hard to bring you a seamless video consultation experience. Please check back later.',
      joining: 'Joining call with {doctorName}...',
      connected: 'Connected',
      callEnded: 'Call Ended',
      mute: 'Mute',
      unmute: 'Unmute',
      startVideo: 'Start Video',
      stopVideo: 'Stop Video',
      endCall: 'End Call',
      joinCall: 'Join Call'
    },
  },
};
