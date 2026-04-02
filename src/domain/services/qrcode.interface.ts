export interface IQrcode {
  generateQRCode(otpAuthUrl: any): Promise<any>;
}
