// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
//
// Setup instructions: https://rtsee.io/tutorials/how-to-create-a-project

export const environment = {
  production: false,
  gTagId: '',
  // Replace this placeholder with your Application ID from https://rtsee.io/applications
  // Detailed setup guide: https://rtsee.io/tutorials/how-to-create-a-project
  rtseeAppId: 'copy_your_rtsee_app_id_here',
  stripePublicKey: '',
  // Connects to production rtsee-service by default.
  // Change to 'http://localhost:3000' if you are running rtsee-service locally.
  wsUrl: 'https://api.rtsee.io',
  apiUrl: 'https://api.rtsee.io',
  uploadCompanionUrl: 'https://api.rtsee.io',
};
