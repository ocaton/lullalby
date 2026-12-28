// The whole story lives here. All of it is SAMPLE text until you replace it.
// For a real photo: save it in site/photos/ and add photo: 'photos/name.jpg' to a month.
const CONTENT = {
  draft: true, // false hides the "rough draft" line
  // 'YYYY-MM' works; 'YYYY-MM-DD' turns the big number at the end into days.
  met: '2024-03', // first photo in the pile is this month
  // Cut-out face photos for the two of you, for example 'photos/me.png'. Empty means a drawing.
  faces: { me: '', you: '', ride: { me: '', you: '' } },
  // The order she plays in. Remove a name to drop that chapter.
  order: ['pick', 'meet', 'clean', 'date', 'pack', 'grade', 'rain', 'official', 'find', 'favs', 'trip', 'friday', 'noodle', 'pile', 'hold'],
  pick: { title: 'Our first year', say: 'I kept everything. Pick a marker and I’ll show you.' },
  meet: { title: 'Oh. Hi.', when: 'March 2024', say: 'He is behind that crowd. Drag yourself over.', friends: ['oh', 'after you', 'bye'], alone: 'Nobody left to hide behind.', thoughts: ['…', 'oh no', 'act normal'], hi: 'hi', done: 'Hi.', next: 'One month later' },
  date: { title: 'First date', when: 'April 2024', say: 'Where are we going? You choose.', options: [
    { id: 'coffee', label: 'Coffee', recap: 'went for coffee' },
    { id: 'film', label: 'A film', recap: 'saw a bad film' },
    { id: 'walk', label: 'A long walk', recap: 'walked up a hill' } ] },
  coffee: { title: 'Say when', say: 'Press and hold to pour. Let go at the line.', more: 'Bit more.', done: 'Perfect. We said one cup and stayed four hours.', spill: 'Too much. We stayed four hours anyway.', next: 'Step outside' },
  film: { title: 'Bad film', say: 'Catch ten bits of popcorn. Ignore the film.', steal: 'I ate one. Sorry.', done: 'I remember the popcorn and nothing else.', next: 'Step outside' },
  walk: { title: 'Nearly there', say: 'Drag us to the top.', thoughts: ['', 'nearly there', 'nearly there', 'NEARLY there'], done: 'Best view. Worst shoes.', next: 'Head back down' },
  rain: { title: 'One umbrella', say: 'It rained. We had one umbrella. Keep us both dry.', done: 'You took most of it. I didn’t mind.', next: 'Start a new year' },
  official: { title: 'So, about us', when: 'June 2024', say: 'I had one question. Tick a box.', q: 'Will you be my girlfriend?', yes: 'Yes', no: ['No', 'No?', 'Are you sure', 'Hmm', 'Fine, yes'], done: 'That’s a yes. No refunds.', next: 'Go somewhere sunny' },
  trip: { title: 'Wrong platform', say: 'You lead, I’ll follow. Drag yourself to the station.', done: 'You had the map upside down. Good trip.', next: 'Go home hungry', places: [
    { name: 'Home', x: .12, y: 320 },
    { name: 'Station', x: .3, y: 110, note: 'Wrong platform, right train. Now the market.' },
    { name: 'Market', x: .5, y: 290, note: 'You bought flowers and carried them all day. Up the hill.' },
    { name: 'Hill', x: .68, y: 90, note: 'Nearly there, I said, four times. Last one, the sea.' },
    { name: 'Sea', x: .87, y: 300 } ] },
  friday: { title: 'Friday night', say: 'What’s for dinner? You choose.', options: [
    { id: 'cook', label: 'Let me cook', recap: 'set fire to dinner' },
    { id: 'order', label: 'Order noodles', recap: 'ordered noodles' } ] },
  cook: { title: 'I can cook', say: 'Brave choice. Tap the flames out, quickly.', again: 'That one came back.', done: 'So. Noodles?', next: 'Order noodles' },
  noodle: { title: 'Last noodle', say: 'One noodle left. Keep tapping to slurp.', done: 'I knew it was the same noodle.', next: 'See what we kept' },
  pile: { title: 'The evidence', say: 'A year of us, in one pile. Throw each photo aside to see the next.', done: 'There was something under there.', next: 'What is it?' },
  hold: { title: 'Hold on', say: 'It only opens if we hold on. Press and don’t let go.', slip: 'Don’t let go yet.' },
  clean: { title: 'Paw prints', say: 'A cat walked on the answer. Rub it clean.', reply: '“The answer goes here.”', cat: ['…', 'no', 'fine'], done: 'All clean.', next: 'Next' },
  pack: { title: 'Pack a bag', say: 'It was meant to be a surprise. Drag yourself onto the bike.', plan: 'where to?', signs: ['Cafe', 'Market'], ride: 'Hold to ride.', thoughts: ['ooh', 'hm', 'trees?'], arrive: 'We are here.', cold: 'brr', repack: 'Pack again, properly this time.', needs: [{ id: 'warm', say: 'cold' }, { id: 'food', say: 'hungry' }, { id: 'feet', say: 'my feet' }], sorry: 'sorry', ready: 'ready', pretty: ['nice here', 'very'], recap: 'You packed the shoes too.', items: [{ id: 'jacket', label: 'Jacket', need: 'warm' }, { id: 'sandwich', label: 'Sandwich', need: 'food' }, { id: 'heels', label: 'Heels', quip: 'really?' }, { id: 'gloves', label: 'Gloves', need: 'warm' }, { id: 'flask', label: 'Flask', need: 'warm' }, { id: 'lipstick', label: 'Lipstick', quip: 'for whom?' }, { id: 'snack', label: 'Snacks', need: 'food' }, { id: 'shoes', label: 'Real shoes', need: 'feet' }], done: 'Packed.', next: 'Next' },
  grade: { title: 'Report card', say: 'Grade the evening.', label: 'Your mark out of ten', hand: 'Hand it in', full: 'Nothing gets a ten.', recap: 'You gave it a #.', low: 'Harsh.', mid: 'Fair.', lines: { 10: 'Too kind.' }, done: 'Marked.', next: 'Next' },
  find: { title: 'Lost sock', say: 'Find the sock. Hurry.', places: [{ id: 'rack', label: 'Shoe rack' }, { id: 'bed', label: 'Bed' }, { id: 'bag', label: 'Bag' }], miss: ['Not there.', 'Not there either.'], found: 'Found it. Now hold the heart.', send: 'hold to send', done: 'Sent.', next: 'Next' },
  favs: { title: 'Favourites', say: 'Catch the good food.', each: 2, items: [{ id: 'mango', label: 'Mango', good: true }, { id: 'dalle', label: 'Pickle', good: true }, { id: 'pork', label: 'Pork', no: 'Not that.' }, { id: 'peas', label: 'Peas', no: 'Not peas.' }], done: 'Asleep.', next: 'Next' },
  letterTitle: 'For you',
  letter: ['This is where your letter goes. Three or four short paragraphs are plenty.', 'Start with a small moment only the two of you know. Then say what changed for you this year.', 'End with the thing you most want her to remember.'],
  sign: 'Me',
  next: { say: 'Where do we go next?', reply: 'Deal. I’ll start planning.', options: ['Northern lights', 'A week by the sea', 'Nowhere. Sofa.'] },
  blank: 'Next one goes here',
  counts: [['41', 'coffees, one of them on my shirt'], ['23', 'films started'], ['9', 'films you were awake for'], ['1', 'umbrella between us'], ['3', 'dinners I set fire to']],
  // Bits lying around each chapter. She can drag them too.
  // photo: a month number from 0. note, slip and pill: any text.
  scraps: {
    pick: [['photo', 8, 78, 6, 7], ['photo', 12, 60, 52, -8], ['note', 'press play, not sleep', 86, 60, 5], ['pill', 'exhibit A', 57, 30, -9]],
    meet: [['note', 'be cool', 82, 8, 6]],
    date: [['photo', 1, 80, 5, 6]],
    coffee: [['photo', 1, 80, 10, 5], ['note', 'one cup, they said', 7, 58, -6]],
    film: [['slip', 'Admit two. Row G. Talking allowed.', 74, 10, 5]],
    walk: [['note', 'bring better shoes', 82, 7, 7]],
    rain: [['photo', 4, 81, 6, 6], ['pill', 'still raining', 6, 62, -10]],
    official: [['photo', 3, 80, 6, 5], ['note', 'say it normally', 7, 55, -6]],
    trip: [['slip', 'Single, off-peak. Platform 4 (it was 7).', 72, 20, 4]],
    friday: [['photo', 13, 80, 6, 6], ['note', 'takeaway menu is in the drawer', 7, 55, -5]],
    cook: [['note', 'batteries for smoke alarm', 82, 9, 6]],
    noodle: [['photo', 13, 80, 5, -6], ['pill', 'sharing is caring', 7, 88, -6]],
    pile: [['pill', '15 items', 66, 46, 7]],
    hold: [['note', 'nearly at the end', 82, 9, 5]]
  },
  months: [
    { art: 'hello', title: 'The day we met', note: 'I said something clever. Probably.' },
    { art: 'coffee', title: 'Our first date', note: 'They had to ask us to leave.' },
    { art: 'lights', title: 'Out in the cold', note: 'Your hands were freezing.' },
    { art: 'calendar', title: 'Official', note: 'Best question I ever asked.' },
    { art: 'rain', title: 'One umbrella', note: 'I got very wet.' },
    { art: 'cinema', title: 'The bad film', note: 'Great popcorn.' },
    { art: 'flowers', title: 'Market flowers', note: 'You carried them all day.' },
    { art: 'train', title: 'Our first trip', note: 'Wrong platform, right train.' },
    { art: 'beach', title: 'Sea day', note: 'Sand in the bag for weeks.' },
    { art: 'wheel', title: 'Top of the wheel', note: 'You held on quite hard.' },
    { art: 'hill', title: 'The long walk', note: 'Nearly there, I said.' },
    { art: 'cake', title: 'Your birthday', note: 'The cake leaned. We ate it.' },
    { art: 'pumpkin', title: 'Pumpkin night', note: 'Yours had a face. Mine had holes.' },
    { art: 'noodles', title: 'A quiet Sunday', note: 'Noodles, blanket, same show.' },
    { art: 'tree', title: 'The small tree', note: 'Too many lights.' }
  ]
};
