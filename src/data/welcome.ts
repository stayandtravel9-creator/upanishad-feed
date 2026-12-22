import { WelcomeConfig } from '../types';

// The first-time questions: what the reader is looking for, which text we suggest,
// and one small thing to do each day. All of it can be changed in Editor.
export const defaultWelcome: WelcomeConfig = {
  question: { hi: 'तुम यहाँ क्या खोजने आए हो?', en: 'What are you looking for?' },
  options: [
    {
      id: 'silence', hi: 'मौन', en: 'Silence', book: 'katha',
      daily: { hi: 'हर सुबह तीन श्लोक पढ़ो। हर श्लोक के बाद आँखें बंद करके एक धीमी साँस लो, फिर आगे बढ़ो।', en: 'Read three verses each morning. After each one, close your eyes for one slow breath before you swipe.' },
    },
    {
      id: 'stress', hi: 'मन बहुत भागता है', en: 'A mind that will not rest', book: 'gita',
      daily: { hi: 'दिन के सबसे भारी समय पर एक श्लोक पढ़ो। उसे दो बार पढ़ो। फिर फ़ोन रखकर दस साँसें गिनो।', en: 'Read one verse at the heaviest hour of your day. Read it twice. Then put the phone down and count ten breaths.' },
    },
    {
      id: 'decision', hi: 'एक निर्णय, जो मुझसे नहीं हो रहा', en: 'A decision I cannot make', book: 'gita',
      daily: { hi: 'हर दिन पाँच श्लोक पढ़ो। अंत में एक पंक्ति लिखो: आज मेरा काम क्या है?', en: 'Read five verses a day. At the end, write one line: what is mine to do today?' },
    },
    {
      id: 'work', hi: 'काम में सफलता, बिना टूटे', en: 'To do well at work without burning out', book: 'gita',
      daily: { hi: 'काम शुरू करने से पहले दो श्लोक पढ़ो। आज का एक काम चुनो, और उसे नतीजे की चिंता किए बिना पूरा करो।', en: 'Read two verses before you start work. Choose one task today and finish it without checking how it will be received.' },
    },
    {
      id: 'loss', hi: 'मृत्यु या किसी को खोने का डर', en: 'Fear of death, or of losing someone', book: 'katha',
      daily: { hi: 'रात को सोने से पहले तीन श्लोक पढ़ो। पढ़ने के बाद एक मिनट चुप बैठो। कोई उत्तर मत खोजो।', en: 'Read three verses at night before sleep. Then sit quietly for one minute. Do not look for an answer.' },
    },
    {
      id: 'curious', hi: 'बस जानना चाहता हूँ', en: 'I am only curious', book: 'katha',
      daily: { hi: 'हर दिन एक ही समय पर तीन श्लोक पढ़ो। जो श्लोक रुकने को कहे, उसे सहेज लो।', en: 'Read three verses at the same time each day. Save the one that makes you stop.' },
    },
  ],
};
