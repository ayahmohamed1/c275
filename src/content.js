// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  memories: {
    title: 'our memories',
    nextButton: 'SEE A LETTER',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️', tag: 'love' },
    ],
  },



  flowers: {
    title: 'for you',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"You are my favorite part of every day. "`,
      `"My safest place is wherever you are. "`,
      `"I fall in love with you in the little moments. "`,
      `" You make my world a little more beautiful. "`,
      `"My favorite person, in every lifetime. "`,
      `" You are the love I never knew I needed. "`,
      `"Every version of my future has you in it."`,
      `"A year with you, and still my favorite hello."`,
    ],
  },

  song: {
    title: 'our song',
    nextButton: 'A VIRTUAL FLOWERS FOR YOU',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    nextButton: 'A SONG FOR YOU',
    message: ` 
    My love,

Happy anniversary to us, my favorite person. ❤️

I don’t think words will ever be enough to explain how much you mean to me and how grateful I am to have you in my life. This past year has been filled with so many beautiful moments, but also challenges and difficult days, and through all of them, you’ve continued to stand by my side, love me, and choose me
Thank you for being patient with me, even on the days when I’m not the easiest person to understand. Thank you for loving me through my complicated moments, for reassuring me when I need it, and for never making me feel like I’m too much to love. I know we haven’t always had it easy, and we’ve faced our own struggles, but what means the most to me is seeing how determined you are to hold on to us and work through things together.
You have a beautiful way of making me feel loved, valued, and important. You remind me that I deserve all the love in the world, even on the days when I struggle to see that in myself. You make me feel like a priority, not just through your words, but through the way you show up for me and make space for me in your life
I love you not only for the way you treat me, but for the person you are, for your heart, your kindness, your dedication, and the love you keep giving me. I’m so proud of what we’ve built together, and I hope we continue growing, learning, and choosing each other through every season of life.
If there’s one thing I want you to always remember, it’s that you are loved, appreciated, and just as important to me as you make me feel in your life.
Thank you for being my person, my comfort, and one of the most beautiful parts of my life.Here’s to our first year, to all the memories we’ve made, and to all the years and memories still waiting for us
I love you, endlessly. Here’s to us, always. ❤️
`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
