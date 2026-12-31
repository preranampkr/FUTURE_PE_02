// Real-voice UGC pack: 8 ads written for real customers / student creators to film on their own phones.
// One data file drives docs/ugc.html and outputs/11_ugc_pack.md (tools/export_ugc.js).
// Rules: only facts from the café's own website; opinions are left as [slots] the creator fills honestly;
// anything not on the website is marked [CONFIRM] and has a fallback line that is true without it.
window.UGC = {
  facts_checked: 'Dec 2026',
  rules: [
    'The creator says only what is true for them. Anything in [square brackets] is theirs to fill, in their own words.',
    'No scripted praise ("best in town", "life-changing"). A mixed verdict is fine and reads as more honest.',
    'Prices, hours and products come from the café\'s own website (Dec 2026). Re-check before posting.',
    '[CONFIRM] lines are not used until the owner confirms them. Each has a fallback that is already true.',
    'Anyone else on camera agrees to be filmed. Tag the post as a paid partnership if the creator is paid or gets free food.'
  ],
  ads: [
    {
      id: 'broke-birthday', n: 1, emoji: '🎂',
      title: 'Roommate\'s birthday is tonight and I have ₹400',
      who: 'Student, hostel room, selfie video', len: 25, goal: 'WhatsApp bento orders',
      problem: 'Forgot a friend\'s birthday, little money, little time.',
      solution: 'A bento cake from ₹350, ordered on WhatsApp.',
      hooks: ['My roommate\'s birthday is tonight. I found out an hour ago.', 'Budget: ₹400. Deadline: tonight. Let\'s go.', 'Things I can afford for a birthday: this one small cake.'],
      beats: [
        { t: '0–3 s', shot: 'Face to camera, a little panicked', say: 'My roommate\'s birthday is tonight. I found out an hour ago.', text: 'budget: ₹400' },
        { t: '3–8 s', shot: 'Shows UPI balance or wallet (blur the numbers you don\'t want shown)', say: 'A proper cake is about a thousand rupees. Not happening.', text: '' },
        { t: '8–15 s', shot: 'Holding the small bento box, opens it', say: 'So I got a bento cake from Flurry\'s. ₹350. It\'s small, but it\'s a real birthday cake, and that\'s the whole point.', text: 'bento cake · from ₹350' },
        { t: '15–21 s', shot: 'Roommate\'s reaction (only with their OK)', say: '[their real reaction, unscripted]', text: '' },
        { t: '21–25 s', shot: 'Back to face', say: 'If you\'re broke and late like me, you can order it on WhatsApp.', text: 'Flurry\'s · Manipal & Udupi · link in bio' }
      ],
      cta: 'Order a bento on WhatsApp: link in bio.',
      caption: 'Found out in the afternoon. Sorted by night. Bento cakes from ₹350 at Flurry\'s, Manipal & Udupi. Order on WhatsApp 🎂',
      tags: ['#manipal', '#udupi', '#bentocake', '#hostellife', '#birthdayonabudget'],
      story: ['Poll: "Ever forgotten a friend\'s birthday?" Yes / Also yes', 'Photo of the bento + "₹350, ordered on WhatsApp"', 'Link sticker: "Order a bento"'],
      shorts: 'Title: "₹400 birthday emergency in Manipal". Swap "link in bio" for "WhatsApp link in the description".',
      confirm: ['Same-day bento orders possible? If not, change the hook to "My roommate\'s birthday is tomorrow."', 'Is a written message on the bento included?'],
      tips: 'Film in real hostel light. Don\'t tidy the room too much: it should look like a real evening.'
    },
    {
      id: 'cake-hater', n: 2, emoji: '🍰',
      title: 'I don\'t like cake. My friend made me try this.',
      who: 'Two friends at a café table, one phone', len: 20, goal: 'Café visits (cheesecake)',
      problem: 'Some people find sponge cake dry or too sweet and skip dessert.',
      solution: 'Cheesecake is a different dessert: Biscoff cheesecake, ₹150 a slice.',
      hooks: ['You said you don\'t like cake.', 'Converting a cake hater, live.', 'POV: your friend says "I don\'t like cake" one more time.'],
      beats: [
        { t: '0–3 s', shot: 'Friend holding a fork out across the table', say: 'Friend: "You said you don\'t like cake." Them: "I don\'t."', text: 'the "I don\'t like cake" friend' },
        { t: '3–8 s', shot: 'Close-up of the Biscoff cheesecake slice', say: 'Friend: "It\'s cheesecake. Different thing. ₹150."', text: 'Biscoff cheesecake · ₹150' },
        { t: '8–14 s', shot: 'First bite, real reaction. Don\'t cut away early', say: '[honest verdict, whatever it is]', text: '' },
        { t: '14–20 s', shot: 'Both at the table', say: '[If true:] "There are like eleven of these. We\'re coming back for the rest."', text: 'Flurry\'s · open till 11 PM' }
      ],
      cta: 'Come try one: open every day till 11 PM.',
      caption: 'Converting a cake hater, one slice at a time. Biscoff cheesecake ₹150 at Flurry\'s, Manipal & Udupi.',
      tags: ['#cheesecake', '#manipal', '#udupifood', '#biscoff'],
      story: ['Quiz: "Is cheesecake a cake?" Yes / No / It\'s complicated', 'Boomerang of the first bite', '"Open till 11 PM" + location sticker'],
      shorts: 'Keep the first bite in full; Shorts viewers stay for the reaction. Title: "Making my friend who hates cake try cheesecake".',
      confirm: [],
      tips: 'If the verdict is "it\'s okay", post it anyway. "Okay, I get it now" is more believable than "amazing".'
    },
    {
      id: 'five-hundred', n: 3, emoji: '🪙',
      title: 'Rating everything I got with ₹500',
      who: 'Student creator, café table, top-down shots', len: 30, goal: 'Café visits (menu range)',
      problem: 'Students want to know what\'s worth it before spending.',
      solution: 'A real-priced ₹500 order, rated honestly by the creator.',
      hooks: ['I have ₹500. Let\'s see how far it goes at Flurry\'s.', 'Rating everything I ordered, honestly.', '₹500 dessert budget: was it worth it?'],
      beats: [
        { t: '0–3 s', shot: 'Hand fanning ₹500 (or showing it on UPI)', say: 'Five hundred rupees. Let\'s see how far it goes.', text: '₹500 challenge' },
        { t: '3–10 s', shot: 'Top-down: tea arrives', say: 'Tea, twenty-five. [rating out of 10, and why in five words]', text: 'tea · ₹25' },
        { t: '10–18 s', shot: 'Sizzling Brownie arrives, still sizzling', say: 'Sizzling Brownie, one-fifty. [rating + reason]', text: 'sizzling brownie · ₹150' },
        { t: '18–25 s', shot: 'Cheesecake slice', say: 'Cheesecake, around one-fifty. [rating + reason]', text: 'cheesecake · ₹140–165' },
        { t: '25–30 s', shot: 'Face to camera with the empty plates', say: 'Total: [real total]. [Would you spend it again? Be honest.]', text: 'Flurry\'s · Manipal & Udupi' }
      ],
      cta: 'Comment what you\'d get with ₹500.',
      caption: '₹500 at Flurry\'s, rated honestly. What would you have ordered? 👇',
      tags: ['#manipal', '#studentbudget', '#dessert', '#udupi'],
      story: ['"Guess my total" slider', 'Three items, one per frame, each with the rating', 'Question box: "What should I try next?"'],
      shorts: 'Put the total in the title: "What ₹500 gets you at a Manipal dessert café".',
      confirm: [],
      tips: 'Ratings must be the creator\'s own. If something is a 5/10, say 5/10. The comment section will trust the 9s more.'
    },
    {
      id: 'study-break', n: 4, emoji: '🌙',
      title: '10 PM, exam week, one tea',
      who: 'Student, walking to the café at night, voiceover', len: 20, goal: 'Late visits (open till 11)',
      problem: 'Exam week: tired, staring at notes, need a real break.',
      solution: 'A ₹25 tea and a walk. The café is open till 11 PM.',
      hooks: ['It\'s 10 PM and I\'ve read the same page four times.', 'Exam week rule: one walk, one tea, back to notes.', 'The only break I\'m allowed tonight.'],
      beats: [
        { t: '0–4 s', shot: 'Desk with open notes, laptop glow', say: 'It\'s ten PM and I\'ve read the same page four times.', text: 'exam week, day 3' },
        { t: '4–9 s', shot: 'Shoes on, walking out (street or corridor)', say: 'New rule: one walk, one tea, back to the notes.', text: '' },
        { t: '9–15 s', shot: 'Tea on the counter, steam', say: 'Tea\'s twenty-five rupees and they\'re open till eleven, so this is my reward for finishing one unit.', text: 'tea · ₹25 · open till 11 PM' },
        { t: '15–20 s', shot: 'Back at the desk, cup next to notes', say: '[one honest line about whether it helped]', text: 'Flurry\'s · Manipal' }
      ],
      cta: 'Save this for exam week.',
      caption: 'Exam week break: one walk, one ₹25 tea, back to the notes. Flurry\'s is open till 11 PM. Save this for exam week ☕',
      tags: ['#examweek', '#manipal', '#studybreak', '#mitmanipal'],
      story: ['"How many units left?" slider', 'Tea photo + "₹25 · open till 11"', '"Back to it" with a countdown sticker for the exam'],
      shorts: 'Calm music, slow cuts. Title: "My exam-week rule in Manipal".',
      confirm: [],
      tips: 'Keep it quiet and real. No dancing, no trending audio needed. Night footage with low light is fine.'
    },
    {
      id: 'parent-order', n: 5, emoji: '👨‍👩‍👧',
      title: 'Ordering my daughter\'s birthday cake, start to finish',
      who: 'Parent in Udupi, phone screen recording + voiceover', len: 30, goal: 'Custom / 1 kg cake orders',
      problem: 'Parents want a custom cake without visiting the shop many times.',
      solution: 'Order on WhatsApp with a photo, flavour, size and message; pick up at the Udupi outlet.',
      hooks: ['How I ordered my daughter\'s birthday cake without leaving the house.', 'One WhatsApp message, one birthday cake.', 'What I sent the bakery, and what we got.'],
      beats: [
        { t: '0–4 s', shot: 'Child\'s drawing or reference photo of the cake idea', say: 'My daughter turns six and she wanted [her idea].', text: 'birthday cake, Udupi' },
        { t: '4–12 s', shot: 'Screen recording: WhatsApp message (blur numbers)', say: 'I sent one message: the photo, the flavour, one kilo, the name, and the pickup date.', text: '1 kg · from ₹1,200' },
        { t: '12–20 s', shot: 'Picking up the box at the Udupi outlet', say: '[how the pickup went, honestly]', text: '' },
        { t: '20–26 s', shot: 'Cake on the table, candles', say: '[her reaction / your honest verdict]', text: '' },
        { t: '26–30 s', shot: 'Cake close-up', say: 'If you\'re in Udupi, this is the message format I used.', text: 'Flurry\'s · Udupi · order on WhatsApp' }
      ],
      cta: 'Save the message format; order on WhatsApp.',
      caption: 'How I ordered my daughter\'s birthday cake on WhatsApp: photo, flavour, size, name, date. Flurry\'s, Udupi 🎂',
      tags: ['#udupi', '#birthdaycake', '#customcake', '#udupimoms'],
      story: ['Screenshot of the message format (no numbers)', 'Pickup photo', 'Cake + link sticker "Order a cake"'],
      shorts: 'Show the message template on screen for 3 seconds so people can screenshot it.',
      confirm: ['How many days\' notice for a custom cake?', 'Eggless option available? (only mention if confirmed)'],
      tips: 'The message template is the most useful part: keep it readable on screen.'
    },
    {
      id: 'first-time', n: 6, emoji: '📍',
      title: 'First time at Flurry\'s? Things I\'d tell you',
      who: 'Regular customer, quick cuts inside the café', len: 25, goal: 'First visits',
      problem: 'New students don\'t know what to order or how the place works.',
      solution: 'Plain tips from someone who\'s been: hours, prices, what to try.',
      hooks: ['First time at Flurry\'s? Here\'s what I\'d tell you.', 'Three things nobody tells you about Flurry\'s.', 'New in Manipal? Save this.'],
      beats: [
        { t: '0–3 s', shot: 'Walking in, door/sign', say: 'First time here? Three things.', text: 'first-timer tips' },
        { t: '3–10 s', shot: 'Menu board or menu', say: 'One: it\'s open ten to eleven, every day.', text: '10 AM–11 PM daily' },
        { t: '10–17 s', shot: 'Drinks on the table', say: 'Two: drinks are dine-in, so sit down for them.', text: 'drinks: dine-in' },
        { t: '17–25 s', shot: 'Your usual order', say: 'Three: my usual is [your real order], because [real reason].', text: 'Flurry\'s · Manipal & Udupi' }
      ],
      cta: 'Send this to the friend who\'s new here.',
      caption: 'First time at Flurry\'s? Open 10–11 daily, two outlets (Manipal & Udupi). My usual is in the video. What\'s yours?',
      tags: ['#manipal', '#udupi', '#newinmanipal', '#cafe'],
      story: ['"New to Manipal?" Yes / I\'ve been here forever', 'Tip 1 + tip 2 on one frame', '"My usual" photo + question box "What\'s yours?"'],
      shorts: 'Title: "First time at this Manipal dessert café? Watch this".',
      confirm: ['Are drinks still dine-in only? (The website said so in Dec 2026.)'],
      tips: 'Point at things instead of explaining them. Tip 3 must be the creator\'s actual order.'
    },
    {
      id: 'unboxing', n: 7, emoji: '📦',
      title: 'Quiet bento unboxing',
      who: 'Anyone, desk or table, no talking (ASMR style)', len: 15, goal: 'Bento orders (product look)',
      problem: 'People don\'t know how small or big a bento cake really is.',
      solution: 'Show the real size and the box, with the price on screen.',
      hooks: ['(no voice) the sound of the box opening', 'On screen: "how big is a ₹350 bento cake?"', 'On screen: "for the friend who said no gifts"'],
      beats: [
        { t: '0–3 s', shot: 'Closed box on a table, hands untie / open it', say: '(no voice, real sound only)', text: 'how big is a ₹350 bento cake?' },
        { t: '3–8 s', shot: 'Lift the lid slowly, cake revealed', say: '(sound)', text: '' },
        { t: '8–12 s', shot: 'Phone or hand next to the cake for scale', say: '(sound)', text: 'about the size of [your hand / a phone]' },
        { t: '12–15 s', shot: 'Cut a slice or add one candle', say: '(sound)', text: 'Flurry\'s · bento from ₹350 · order on WhatsApp' }
      ],
      cta: 'Order on WhatsApp: link in bio.',
      caption: 'How big is a bento cake really? Mine, next to my hand. From ₹350 at Flurry\'s, Manipal & Udupi.',
      tags: ['#bentocake', '#unboxing', '#manipal', '#asmr'],
      story: ['Video of the lid opening', '"For scale" photo with a hand', 'Link sticker "Order a bento"'],
      shorts: 'Loop it: end on the closed box so the Short replays smoothly.',
      confirm: [],
      tips: 'Turn off music; real sound is the whole point. Use a plain background.'
    },
    {
      id: 'far-away', n: 8, emoji: '📱',
      title: 'My best friend is in Manipal. I\'m not.',
      who: 'Someone in another city, video call screen + selfie', len: 25, goal: 'Orders for friends in Manipal',
      problem: 'A friend\'s birthday in Manipal when you live somewhere else.',
      solution: 'Order a bento for a local friend to pick up, then join the cutting on a video call.',
      hooks: ['My best friend is in Manipal. I\'m 600 km away.', 'How I did a birthday from another city.', 'Long-distance birthday, sorted from my phone.'],
      beats: [
        { t: '0–4 s', shot: 'Selfie, your city in the background', say: 'My best friend\'s in Manipal and I\'m [distance] away.', text: 'long-distance birthday' },
        { t: '4–11 s', shot: 'WhatsApp message to the café (blur numbers)', say: 'So I messaged Flurry\'s: one bento, her name on top, and her roommate picks it up.', text: 'bento · from ₹350' },
        { t: '11–19 s', shot: 'Screen recording of the video call, cake being cut', say: '[the real moment on the call]', text: '' },
        { t: '19–25 s', shot: 'Back to selfie', say: '[one honest line about how it felt]', text: 'Flurry\'s · Manipal · order on WhatsApp' }
      ],
      cta: 'Send this to your friend who lives far away.',
      caption: 'She\'s in Manipal, I\'m not. One WhatsApp order, one video call, one very confused roommate. Flurry\'s bento from ₹350.',
      tags: ['#longdistancefriendship', '#manipal', '#bentocake', '#birthday'],
      story: ['"Who\'s your long-distance friend?" mention sticker', 'Screenshot of the call', 'Link sticker "Order for a friend"'],
      shorts: 'Title: "Doing my best friend\'s birthday from 600 km away".',
      confirm: ['Can someone else pick up an order placed by a friend?', 'Is online payment (UPI) before pickup accepted?'],
      tips: 'Ask the friend before posting the call recording.'
    }
  ]
};
