import { FeedItem } from '../types';

// The feed, in reading order. Verse numbering is adhyaya.valli.verse.
// `index` is the verse's position among all 119 verses:
// 1.1 = 1-29, 1.2 = 30-54, 1.3 = 55-71, 2.1 = 72-86, 2.2 = 87-101, 2.3 = 102-119.
// To add a verse, copy a block, give it a new id, and place it in order.
export const katha: FeedItem[] = [
  {
    id: 'k-1-1-20', type: 'verse', ref: '1.1.20', index: 20, speaker: 'nachiketa',
    sloka: ['येयं प्रेते विचिकित्सा मनुष्ये', 'अस्तीत्येके नायमस्तीति चैके ।', 'एतद्विद्यामनुशिष्टस्त्वयाहं', 'वराणामेष वरस्तृतीयः ॥'],
    hi: 'मरे हुए मनुष्य के बारे में यह संदेह है: कोई कहता है वह रहता है, कोई कहता है नहीं रहता।\nआपसे सीखकर मैं यह जानना चाहता हूँ। मेरे वरों में यही तीसरा वर है।',
    en: 'When a person dies, there is this doubt: some say he still exists, others say he does not.\nTaught by you, I want to know this. Of my boons, this is the third.',
  },
  {
    id: 'q-ask-death', type: 'question', after: '1.1.20',
    hi: 'अगर मृत्यु सामने खड़ी हो, तो तुम उससे क्या पूछोगे?',
    en: 'If Death stood in front of you, what would you ask?',
  },
  {
    id: 'k-1-2-2', type: 'verse', ref: '1.2.2', index: 31, speaker: 'yama',
    sloka: ['श्रेयश्च प्रेयश्च मनुष्यमेतः', 'तौ सम्परीत्य विविनक्ति धीरः ।', 'श्रेयो हि धीरोऽभि प्रेयसो वृणीते', 'प्रेयो मन्दो योगक्षेमाद्वृणीते ॥'],
    hi: 'जो भला है (श्रेय) और जो प्रिय लगता है (प्रेय), दोनों मनुष्य के सामने आते हैं। धीर पुरुष दोनों को परखकर अलग करता है।\nधीर प्रिय को छोड़कर भले को चुनता है; मंद बुद्धि वाला पाने और बचाए रखने के लिए प्रिय को चुनता है।',
    en: 'The good and the pleasant both come to a person. The wise one looks at them closely and tells them apart.\nThe wise choose the good over the pleasant; the dull choose the pleasant, for the sake of getting and keeping.',
  },
  {
    id: 'k-1-2-18', type: 'verse', ref: '1.2.18', index: 47, speaker: 'yama',
    sloka: ['न जायते म्रियते वा विपश्चिन्', 'नायं कुतश्चिन्न बभूव कश्चित् ।', 'अजो नित्यः शाश्वतोऽयं पुराणो', 'न हन्यते हन्यमाने शरीरे ॥'],
    hi: 'यह जानने वाला आत्मा न जन्म लेता है, न मरता है। यह न किसी से बना है, न इससे कोई बना है।\nयह अजन्मा, नित्य, सदा रहने वाला और पुरातन है; शरीर के मारे जाने पर भी यह नहीं मारा जाता।',
    en: 'The knowing Self is not born and does not die. It came from nothing, and nothing came from it.\nUnborn, eternal, everlasting and ancient, it is not killed when the body is killed.',
  },
  {
    id: 'k-1-2-20', type: 'verse', ref: '1.2.20', index: 49, speaker: 'yama',
    sloka: ['अणोरणीयान्महतो महीयान्', 'आत्मास्य जन्तोर्निहितो गुहायाम् ।', 'तमक्रतुः पश्यति वीतशोको', 'धातुप्रसादान्महिमानमात्मनः ॥'],
    hi: 'सूक्ष्म से भी सूक्ष्म और महान से भी महान यह आत्मा हर प्राणी के हृदय की गुफा में छिपा है।\nजो कामना से मुक्त है, वह मन और इंद्रियों के शांत होने पर आत्मा की महिमा देखता है और शोक से पार हो जाता है।',
    en: 'Smaller than the smallest and greater than the greatest, the Self is hidden in the heart of every creature.\nOne who is free of desire sees the glory of the Self when the mind and senses are still, and goes beyond sorrow.',
  },
  {
    id: 'p-watcher', type: 'practice', seconds: 30,
    hi: 'आँखें बंद करो।\nसाँस को कोई देख रहा है।\nउस देखने वाले के साथ रहो।',
    en: 'Close your eyes.\nSomething is watching the breath.\nStay with the one who watches.',
  },
  {
    id: 'k-1-2-23', type: 'verse', ref: '1.2.23', index: 52, speaker: 'yama',
    sloka: ['नायमात्मा प्रवचनेन लभ्यो', 'न मेधया न बहुना श्रुतेन ।', 'यमेवैष वृणुते तेन लभ्यः', 'तस्यैष आत्मा विवृणुते तनूं स्वाम् ॥'],
    hi: 'यह आत्मा न प्रवचन से मिलता है, न बुद्धि से, न बहुत सुनने से।\nजिसे यह स्वयं चुन लेता है, उसी को मिलता है; उसके सामने यह आत्मा अपना स्वरूप खोल देता है।',
    en: 'This Self is not reached by teaching, nor by intellect, nor by much listening.\nIt is reached only by the one it chooses; to that one the Self reveals its own nature.',
  },
  {
    id: 'k-1-3-3', type: 'verse', ref: '1.3.3', index: 57, speaker: 'yama',
    sloka: ['आत्मानं रथिनं विद्धि', 'शरीरं रथमेव तु ।', 'बुद्धिं तु सारथिं विद्धि', 'मनः प्रग्रहमेव च ॥'],
    hi: 'आत्मा को रथ का स्वामी जानो,\nऔर शरीर को रथ।\nबुद्धि को सारथी जानो,\nऔर मन को लगाम।',
    en: 'Know the Self as the master of the chariot, and the body as the chariot.\nKnow the intellect as the charioteer, and the mind as the reins.',
  },
  {
    id: 'k-1-3-4', type: 'verse', ref: '1.3.4', index: 58, speaker: 'yama',
    sloka: ['इन्द्रियाणि हयानाहुः', 'विषयांस्तेषु गोचरान् ।', 'आत्मेन्द्रियमनोयुक्तं', 'भोक्तेत्याहुर्मनीषिणः ॥'],
    hi: 'इंद्रियों को घोड़े कहा गया है, और विषयों को उनके दौड़ने के रास्ते।\nशरीर, इंद्रियों और मन से जुड़े आत्मा को ज्ञानी लोग भोक्ता कहते हैं।',
    en: 'The senses are called the horses, and the things they chase are their roads.\nThe Self joined with body, senses and mind is what the wise call the one who experiences.',
  },
  {
    id: 'q-reins', type: 'question', after: '1.3.3 – 1.3.4',
    hi: 'इस समय तुम्हारी लगाम किसके हाथ में है?',
    en: 'Right now, who is holding your reins?',
  },
  {
    id: 'k-1-3-14', type: 'verse', ref: '1.3.14', index: 68, speaker: 'yama',
    sloka: ['उत्तिष्ठत जाग्रत', 'प्राप्य वरान्निबोधत ।', 'क्षुरस्य धारा निशिता दुरत्यया', 'दुर्गं पथस्तत्कवयो वदन्ति ॥'],
    hi: 'उठो, जागो, और श्रेष्ठ जनों के पास जाकर समझो।\nज्ञानी कहते हैं कि यह रास्ता छुरे की तेज़ धार जैसा है: चलना कठिन, पार करना कठिन।',
    en: 'Arise, awake, go to the great ones and learn.\nThe wise say this path is like the sharp edge of a razor: hard to walk, hard to cross.',
  },
  {
    id: 'p-look-around', type: 'practice', seconds: 30,
    hi: 'रुको। आसपास देखो।\nअब तीन साँसें देखो।',
    en: 'Stop. Look around you.\nNow watch three breaths.',
  },
  {
    id: 'k-2-1-10', type: 'verse', ref: '2.1.10', index: 81, speaker: 'yama',
    sloka: ['यदेवेह तदमुत्र', 'यदमुत्र तदन्विह ।', 'मृत्योः स मृत्युमाप्नोति', 'य इह नानेव पश्यति ॥'],
    hi: 'जो यहाँ है, वही वहाँ है; जो वहाँ है, वही यहाँ है।\nजो यहाँ अनेक-सा देखता है, वह मृत्यु से मृत्यु को जाता है।',
    en: 'What is here is also there; what is there is also here.\nOne who sees many here goes from death to death.',
  },
  {
    id: 'q-two', type: 'question', after: '2.1.10',
    hi: 'आज तुमने कहाँ "दो" देखा, जहाँ शायद एक ही था?',
    en: 'Where did you see "two" today, where there may have been only one?',
  },
  {
    id: 'k-2-2-15', type: 'verse', ref: '2.2.15', index: 101, speaker: 'yama',
    sloka: ['न तत्र सूर्यो भाति न चन्द्रतारकं', 'नेमा विद्युतो भान्ति कुतोऽयमग्निः ।', 'तमेव भान्तमनुभाति सर्वं', 'तस्य भासा सर्वमिदं विभाति ॥'],
    hi: 'वहाँ न सूर्य चमकता है, न चाँद-तारे, न ये बिजलियाँ; फिर यह अग्नि कहाँ?\nउसी के चमकने से सब कुछ चमकता है; उसी के प्रकाश से यह सब प्रकाशित है।',
    en: 'There the sun does not shine, nor the moon and stars, nor this lightning; how could this fire?\nEverything shines only after that shining; by its light all this is lit.',
  },
  {
    id: 'k-2-3-10', type: 'verse', ref: '2.3.10', index: 111, speaker: 'yama',
    sloka: ['यदा पञ्चावतिष्ठन्ते', 'ज्ञानानि मनसा सह ।', 'बुद्धिश्च न विचेष्टति', 'तामाहुः परमां गतिम् ॥'],
    hi: 'जब पाँचों इंद्रियाँ मन के साथ ठहर जाती हैं और बुद्धि भी हलचल नहीं करती, उसे परम गति कहते हैं।',
    en: 'When the five senses rest together with the mind, and the intellect too does not stir, that is called the highest state.',
  },
  {
    id: 'k-2-3-11', type: 'verse', ref: '2.3.11', index: 112, speaker: 'yama',
    sloka: ['तां योगमिति मन्यन्ते', 'स्थिरामिन्द्रियधारणाम् ।', 'अप्रमत्तस्तदा भवति', 'योगो हि प्रभवाप्ययौ ॥'],
    hi: 'इंद्रियों को स्थिर थामे रखना ही योग माना जाता है।\nतब साधक सजग हो जाता है, क्योंकि योग आता भी है और चला भी जाता है।',
    en: 'This steady holding of the senses is what they call yoga.\nThen one becomes watchful, for yoga comes and goes.',
  },
  {
    id: 'p-senses-rest', type: 'practice', seconds: 30,
    hi: 'पाँचों इंद्रियों को आराम दो।\nकुछ मत करो। बस बैठो।',
    en: 'Let the five senses rest.\nDo nothing. Just sit.',
  },
];
