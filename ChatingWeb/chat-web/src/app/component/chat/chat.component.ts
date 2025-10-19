import { Component, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/service/auth.service';
import { ChatService } from 'src/app/service/chat.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements AfterViewChecked {
  @ViewChild('chatBody') chatBody!: ElementRef;

  chatLocked: boolean = true;
  pin: string = '';
  newMessage: string = '';
  messages: any[] = [];
  showEmojiPicker: boolean = false;
  selectedCategory: string = 'smileys';

  constructor(private chatService: ChatService, private auth: AuthService, private router: Router) {
    if (!this.auth.isLoggedIn()) this.router.navigate(['/login']);
    this.loadMessages();
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }
  
  
  unlockChat() {
    if (this.pin === '1234') {
      this.chatLocked = false;
    } else {
      alert("Wrong PIN!");
    }
  }

  /** ✅ Full emoji collections */
  emojisSmileys = [
    '😀','😁','😂','🤣','😃','😄','😅','😆','😉','😊','😋','😎','😍','😘','🥰','😗','😚','🤗','🤔',
    '🤨','😐','😑','😶','🙄','😏','😣','😥','😮','🤐','😯','😪','😫','😴','😌','😛','😜','🤪','😝','🤫',
    '🤭','🤑','😲','☹️','🙁','😖','😞','😟','😤','😢','😭','😦','😧','😨','😩','🤯','😬','😰','😱','🥵','🥶','😳','🤢','🤮','😷','🤧','🥴','😵','😡','😠'
  ];

  emojisLove = [
    '❤️','💖','💕','💞','💘','💝','💓','💗','💟','❣️','💔','💌','💑','💏','💍','💎','💋','🌹','💐','😘'
  ];

  emojisFood = [
    '🍏','🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶️','🌽','🥕','🥔','🍠','🥐','🍞','🥖','🥨','🧀','🥚','🍳','🥞','🥓','🍗','🍔','🍟','🍕','🌭','🥪','🌮','🌯','🥗','🍝','🍣'
  ];

  emojisAnimals = [
    '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🐔','🐧','🐦','🐤','🐣','🐢','🐍','🦖','🐙','🦋'
  ];

  emojisObjects = [
    '⌚','📱','💻','🖥️','🖨️','💡','📷','🎥','🎧','🎮','📚','✏️','🖊️','📅','📦','💰','💳','💎','🔑','🗝️'
  ];

  emojisActivities = [
    '⚽','🏀','🏈','⚾','🎾','🏐','🏓','🥊','🏋️‍♂️','🤸‍♀️','🏄‍♂️','🚴‍♀️','🧘‍♂️','🎭','🎨','🎬','🎤','🎧','🎼','🎹'
  ];

  emojisFlags = [
    "🏁", "🚩", "🎌", "🏴", "🏳️", "🏳️‍🌈", "🏳️", "🏴‍☠️"
  ];

  emojis: string[] = this.emojisSmileys;

  /** ✅ Emoji Picker Toggle + Category */
  toggleEmojiPicker() {
    this.showEmojiPicker = !this.showEmojiPicker;
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'smileys') this.emojis = this.emojisSmileys;
    if (category === 'love') this.emojis = this.emojisLove;
    if (category === 'food') this.emojis = this.emojisFood;
    if (category === 'animals') this.emojis = this.emojisAnimals;
    if (category === 'objects') this.emojis = this.emojisObjects;
    if (category === 'activities') this.emojis = this.emojisActivities;
    if (category === 'flags') this.emojis = this.emojisFlags;
  }

  addEmoji(emoji: string) {
    this.newMessage += emoji;
  }

  /** ✅ Send message with time */
  sendMessage() {
    if (this.newMessage.trim() !== '') {
      const message = {
        text: this.newMessage,
        sender: 'me',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      this.messages.push(message);
      this.newMessage = '';
      this.scrollToBottom();

      
     setTimeout(() => this.scrollToBottom(), 0);
     
    }
  }

  loadMessages() {
    this.messages = this.chatService.getMessages();
  }

  // scrollToBottom() {
  //   try {
  //     this.chatBody.nativeElement.scrollTop = this.chatBody.nativeElement.scrollHeight;
  //   } catch (err) { }
  // }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  scrollToBottom() {
  try {
    const chat = this.chatBody.nativeElement;
    chat.scrollTop = chat.scrollHeight;
  } catch(err) {}
}

// Call after every new message


}



