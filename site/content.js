// The whole story lives here. All of it is SAMPLE text until you replace it.
// For a real photo: save it in site/photos/ and add photo: 'photos/name.jpg' to a month.
const CONTENT = {
  draft: true, // false hides the "rough draft" line
  start: '2026-01-17', // the day you got together
  pick: { say: 'This is a story about two dots. Pick a colour. That one is you.' },
  meet: { say: 'This is me, not knowing what to say. Drag yourself over.', thoughts: ['…', 'she’s looking', 'oh no', 'act normal'], hi: 'hi', done: 'Hi. That was the hard part.', next: 'Ask me out' },
  date: { say: 'First date. Where are we going?', options: [
    { id: 'coffee', label: 'Coffee', recap: 'went for coffee' },
    { id: 'film', label: 'A film', recap: 'saw a bad film' },
    { id: 'walk', label: 'A long walk', recap: 'walked up a hill' } ] },
  coffee: { say: 'Press and hold to pour. Let go at the line.', more: 'Bit more.', done: 'Perfect. We said one cup and stayed four hours.', spill: 'Too much. We stayed four hours anyway.', next: 'Step outside' },
  film: { say: 'Catch ten bits of popcorn. Ignore the film.', steal: 'I ate one. Sorry.', done: 'I remember the popcorn and nothing else.', next: 'Step outside' },
  walk: { say: 'Drag us to the top.', thoughts: ['', 'nearly there', 'nearly there', 'NEARLY there'], done: 'Best view. Worst shoes.', next: 'Head back down' },
  rain: { say: 'It rained. We had one umbrella. Keep us both dry.', done: 'You took most of it. I didn’t mind.', next: 'Go somewhere sunny' },
  trip: { say: 'You lead, I’ll follow. Drag yourself to the station.', done: 'You had the map upside down. Good trip.', next: 'Go home hungry', places: [
    { name: 'Home', x: .12, y: 320 },
    { name: 'Station', x: .3, y: 110, note: 'Wrong platform, right train. Now the market.' },
    { name: 'Market', x: .5, y: 290, note: 'You bought flowers and carried them all day. Up the hill.' },
    { name: 'Hill', x: .68, y: 90, note: 'Nearly there, I said, four times. Last one, the sea.' },
    { name: 'Sea', x: .87, y: 300 } ] },
  friday: { say: 'Friday night. What’s for dinner?', options: [
    { id: 'cook', label: 'Let me cook', recap: 'set fire to dinner' },
    { id: 'order', label: 'Order noodles', recap: 'ordered noodles' } ] },
  cook: { say: 'Brave choice. Tap the flames out, quickly.', again: 'That one came back.', done: 'So. Noodles?', next: 'Order noodles' },
  noodle: { say: 'One noodle left. Keep tapping to slurp.', done: 'I knew it was the same noodle.', next: 'See what we kept' },
  pile: { say: 'A year of us, in one pile. Throw each photo aside to see the next.', done: 'There was something under there.', next: 'What is it?' },
  hold: { say: 'It only opens if we hold on. Press and don’t let go.', slip: 'Don’t let go yet.' },
  letterTitle: 'For you',
  letter: ['This is where your letter goes. Three or four short paragraphs are plenty.', 'Start with a small moment only the two of you know. Then say what changed for you this year.', 'End with the thing you most want her to remember.'],
  sign: 'Me',
  next: { say: 'Where do we go next?', reply: 'Deal. I’ll start planning.', options: ['Northern lights', 'A week by the sea', 'Nowhere. Sofa.'] },
  months: [
    { art: 'coffee', title: 'The first coffee', note: 'They had to ask us to leave.' },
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
    { art: 'tree', title: 'First Christmas', note: 'Small tree, too many lights.' }
  ]
};
