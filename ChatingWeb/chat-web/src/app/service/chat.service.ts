import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private secretKey = 'mySecret1234';
  private messages: any[] = [];

  encryptMessage(msg: string): string {
    return CryptoJS.AES.encrypt(msg, this.secretKey).toString();
  }

  decryptMessage(encryptedMsg: string): string {
    const bytes = CryptoJS.AES.decrypt(encryptedMsg, this.secretKey);
    return bytes.toString(CryptoJS.enc.Utf8);
  }

  sendMessage(msg: string) {
    const encrypted = this.encryptMessage(msg);
    this.messages.push({ sender: 'You', content: msg, encrypted });
    console.log("Encrypted Message:", encrypted);
  }

  getMessages(): any[] {
    return this.messages.map(m => ({ sender: m.sender, content: m.content }));
  }


}
