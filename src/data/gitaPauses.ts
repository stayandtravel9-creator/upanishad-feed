import { Practice, Question } from '../types';

// Pause cards for the Gita: each one comes right after the verse named in `afterVerse`.
export const gitaPauses: { afterVerse: string; card: Question | Practice }[] = [
  { afterVerse: '1.27', card: { id: 'gq-both-sides', type: 'question', after: '1.26 – 1.27', hi: 'किस लड़ाई में तुम्हारे अपने लोग दोनों तरफ़ खड़े हैं?', en: 'In which fight do your own people stand on both sides?' } },
  { afterVerse: '1.47', card: { id: 'gq-put-down', type: 'question', after: '1.47', hi: 'तुमने कौन-सा काम बीच में रख दिया है, क्योंकि वह बहुत भारी लगा?', en: 'What have you put down because it felt too heavy to carry?' } },
  { afterVerse: '2.7', card: { id: 'gq-ask', type: 'question', after: '2.7', hi: 'आख़िरी बार तुमने कब कहा था, "मुझे नहीं पता। मुझे बताओ"?', en: 'When did you last say, "I do not know. Tell me"?' } },
  { afterVerse: '2.20', card: { id: 'gp-watcher', type: 'practice', seconds: 30, hi: 'साँस आती है। साँस जाती है।\nजो इसे देख रहा है, उसे देखो।\nवह न आता है, न जाता है।', en: 'The breath comes. The breath goes.\nLook at the one who is watching it.\nThat one does not come or go.' } },
  { afterVerse: '2.47', card: { id: 'gq-fruit', type: 'question', after: '2.47', hi: 'अगर नतीजा तुम्हारे हाथ में न हो, तो भी तुम आज कौन-सा काम करोगे?', en: 'What would you still do today, if the result were not yours to keep?' } },
  { afterVerse: '2.58', card: { id: 'gp-tortoise', type: 'practice', seconds: 40, hi: 'कछुआ अपने अंग भीतर समेट लेता है।\nआँखें बंद करो।\nध्यान को आवाज़ों से वापस भीतर ले आओ।', en: 'The tortoise draws its limbs in.\nClose your eyes.\nBring your attention back in from the sounds.' } },
  { afterVerse: '2.72', card: { id: 'gq-still', type: 'question', after: '2.54 – 2.72', hi: 'आज तुम्हें किस चीज़ ने हिलाया? क्या वह सचमुच तुम तक पहुँची थी?', en: 'What shook you today? Did it really reach you?' } },
];
