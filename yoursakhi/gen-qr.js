const QRCode = require('qrcode');
const path = require('path');

// Wi-Fi IP from the machine
const ip = '192.168.29.65';
const port = '8081';
const expoUrl = `exp://${ip}:${port}`;

console.log('Generating QR code for:', expoUrl);

QRCode.toFile(
  path.join(__dirname, 'expo-qr.png'),
  expoUrl,
  {
    width: 400,
    margin: 2,
    color: {
      dark: '#3D2459',   // yourSAKHI purple
      light: '#FFF5F7',  // soft pink background
    },
  },
  (err) => {
    if (err) {
      console.error('Error generating QR:', err);
    } else {
      console.log('QR code saved to expo-qr.png');
      console.log('Expo URL:', expoUrl);
    }
  }
);
