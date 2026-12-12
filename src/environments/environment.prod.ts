// Production environment configuration for rtsee-sample.
// Setup instructions: https://rtsee.io/tutorials/how-to-create-a-project

export const environment = {
  production: true,
  gTagId: '',
  // Replace this placeholder with your Application ID from https://rtsee.io/applications
  // Detailed setup guide: https://rtsee.io/tutorials/how-to-create-a-project
  rtseeAppId: 'copy_your_rtsee_app_id_here',
  uploadCompanionUrl: 'https://api.rtsee.io',
  apiUrl: 'https://api.rtsee.io',
  wsUrl: 'https://api.rtsee.io',
  stripePublicKey: '',
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun3.l.google.com:19302' },
    { urls: 'stun:stun4.l.google.com:19302' },
  ],
  version: 'VERSION',
};
