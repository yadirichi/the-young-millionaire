
export const genZMaleStory = [
  {
    id: "scene_1",
    title: "Episode 1: The Wake-Up Call",
    sequence: [
      {
        type: "interlude",
        text: [
          "Welcome to adulthood. The tutorial is over.",
          "You are 25, ambitious, and trying to build an empire, but right now, you’re just trying to survive the month.",
          "You have exactly ₦100,000 to your name.",
          "Your network is decent, but your margin for error is zero."
        ],
        image: "/images/scene1/genzmale.jpg",
        desktopImage: "/images/scene1/genzmale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You open your phone. The notifications are piling up — X and Tiktok drama, a rejection email from a job you forgot you applied for...",
          "...and a reminder that rent is due in 90 days."
        ],
        image: "/images/scene1/genzmale.jpg",
        desktopImage: "/images/scene1/genzmale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "The anxiety hits before you've even brushed your teeth.",
          "What’s your first move to start the month?"
        ],
        image: "/images/options-screen-genz-male.jpg",
        desktopImage: "/images/options-big-screen-genz-male.jpg"

      }
    ],
    options: [
      {
        text: "Close the apps. If I don't look at it, it’s not real. Go back to sleep for \"just 10 more minutes.\"",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "Procrastination kills momentum. You just lost valuable time.",
        nextScene: "scene_2"
      },
      {
        text: "Lock in. Send follow-up texts to clients who owe you money, then spend an hour planning your budget for the month.",
        balanceChange: 15000,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "A client finally pays a small deposit. Good start.",
        nextScene: "scene_2"
      },
      {
        text: "Open the notes app and brutally calculate how to survive on 1k a day. Cancel all your streaming subscriptions immediately.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "stealthSaver",
        feedbackText: "You're saving money, but starting the month with a scarcity mindset.",
        nextScene: "scene_2"
      }
    ]
  },
  {
    id: "scene_2",
    title: "Episode 2: The Friday Group Chat",
    sequence: [
      {
        type: "interlude",
        text: [
          "You make it through the first few days of the month. The grind is real.",
          "You’re drinking cold water and dodging traffic.",
          "By Friday, the city comes alive, and so does the temptation to escape reality."
        ],
        image: "/images/scene2/genzmale.c352183ba3.png",
        desktopImage: "/images/scene2/genzmale(big).a483a96650.jpg"      
            },
      {
        type: "narration",
        text: [
          "Your phone buzzes. \"The Syndicate \" group chat is going off.",
          "The boys are hyping up a Friday night out at a new, ridiculously overpriced lounge."
        ],
        image: "/images/scene2/genzmale.c352183ba3.png",
        desktopImage: "/images/scene2/genzmale(big).a483a96650.jpg"      
            },
      {
        type: "decision",
        text: [
          "The table minimum is heavy, and they expect everyone to split it.",
          "You check your balance. What do you do?"
        ],
        image: "/images/scene2/genzmale.c352183ba3.png",
        desktopImage: "/images/scene2/genzmale(big).a483a96650.jpg"
      }
    ],
    options: [
       {
        text: "Mute the group chat and ghost them. You stay home and watch Netflix.",
        balanceChange: 0,
        socialCapitalChange: -15,
        archetype: "stealthSaver",
        feedbackText: "You're saving money but your friends think you're acting funny. Your network weakens.",
        nextScene: "scene_3"
      },
      {
        text: "Drop the \"I'm in\" text. I can’t be the only one missing out. I'll figure out the money later, vibes are paramount.",
        balanceChange: -35000,
        socialCapitalChange: 15,
        archetype: "flexer",
        feedbackText: "Great networking, terrible budgeting. Your account is bleeding.",
        nextScene: "scene_3"
      },
      {
        text: "Suggest a cheaper spot downtown. \"Let's go somewhere we can actually hear each other speak and talk business.\"",
        balanceChange: -10000,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "You saved cash and kept the connection alive.",
        nextScene: "scene_3"
      },
     
    ]
  },
  {
    id: "scene_3",
    title: "Episode 3: Brotherly",
    sequence: [
      {
        type: "interlude",
        text: [
          "The weekend fades into a blurry Monday. You’re feeling the weight of expectations.",
          "Everyone on your timeline seems to be winning, buying cars, or moving abroad.",
          "You’re just trying to keep your head above water."
        ],
        image: "/images/scene3/genzmale(small).jpg",
        desktopImage: "/images/scene3/genzmale(big).jpg"  
      },
      {
        type: "narration",
        text: [
          "Tuesday afternoon. You get a text from your younger cousin.",
          "\"Boss, things are tight, I need a quick 15k for some school handouts.\""
        ],
        image: "/images/scene3/genzmale(small).jpg",
        desktopImage: "/images/scene3/genzmale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "You know for a fact the handout is 3k, and the rest is for data and vibes.",
          "How do you respond?"
        ],
        image: "/images/options-screen-genz-male.jpg",
        desktopImage: "/images/options-big-screen-genz-male.jpg"
      }
    ],
    options: [
      {
        text: "Send exactly 3k with the caption \"For the handout.\" Boundaries are boundaries.",
        balanceChange: -3000,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Strict boundaries established. Your wallet thanks you.",
        nextScene: "scene_4"
      },
      {
        text: "Ignore the message for two days, then tell him your banking app was down.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "He knows you're lying. Trust drops.",
        nextScene: "scene_4"
      },
      {
        text: "Send the full 15k. I'm the older brother figure; I have to maintain the respect.",
        balanceChange: -15000,
        socialCapitalChange: 10,
        archetype: "flexer",
        feedbackText: "You kept the respect, but it cost you heavily.",
        nextScene: "scene_4"
      },
    ]
  },
  {
    id: "scene_4",
    title: "Episode 4: The Pitch",
    sequence: [
      {
        type: "interlude",
        text: [
          "Mid-month approaches. The balance is looking shaky, but an opportunity knocks.",
          "An old university friend reaches out.",
          "His company needs a freelancer for a quick project, and he thought of you—if your Social Capital is high enough."
        ],
        image: "/images/scene4/genzmale(small).jpg",
        desktopImage: "/images/scene4/genzmale(big).jpg"      
      },
      {
        type: "narration",
        text: [
          "You get on a call with the project manager.",
          "They ask for your rate."
        ],
        image: "/images/scene4/genzmale(small).jpg",
        desktopImage: "/images/scene4/genzmale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "This is your moment to earn, but imposter syndrome is screaming in your ear.",
          "How do you handle the pitch?"
        ],
        image: "/images/options-screen-genz-male.jpg",
        desktopImage: "/images/options-big-screen-genz-male.jpg"
      }
    ],
    options: [
      {
        text: "Over-promise aggressively. Claim you have a whole agency behind you and demand 150k.",
        balanceChange: 0,
        socialCapitalChange: -20,
        archetype: "flexer",
        feedbackText: "You didn't get the contract. They saw right through the lie and cut contact.",
        nextScene: "scene_5"
      },
      {
        text: "Panic and lowball yourself. Tell them you'll do it for 20k just to make sure you get the gig.",
        balanceChange: 20000,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "You got the money, but they won't value you next time.",
        nextScene: "scene_5"
      },
      {
        text: "Pitch your actual value confidently. Frame it as an investment for them. Ask for 80k.",
        balanceChange: 80000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "You've just established yourself as a premium professional.",
        nextScene: "scene_5"
      },
      
    ]
  },
  {
    id: "scene_5",
    title: "Episode 5: Romance Tax",
    sequence: [
      {
        type: "interlude",
        text: [
          "The hustle is exhausting, and lonely.",
          "You feel you need a companion. You match with someone amazing, and tonight is the first date.",
          "You want to impress them, but you also want to eat tomorrow."
        ],
        image: "/images/scene5/genzmale(small).68df8ea949.jpg",
        desktopImage: "/images/scene5/genzmale(big).d478830fec.jpg"
      },
      {
        type: "narration",
        text: [
          "You’re staring at the reservation screen.",
          "She has high aesthetic standards on TikTok."
        ],
        image: "/images/scene5/genzmale(small).68df8ea949.jpg",
        desktopImage: "/images/scene5/genzmale(big).d478830fec.jpg"
      },
      {
        type: "decision",
        text: [
          "The pressure to spend is fighting against your desire to actually get to know her without the superficial distractions.",
          "What's the plan?"
        ],
        image: "/images/scene5/genzmale(small).68df8ea949.jpg",
        desktopImage: "/images/scene5/genzmale(big).d478830fec.jpg"
      }
    ],
    options: [
      {
        text: "Text her saying you have a \"stomach bug\" and cancel. You can't face the financial pressure.",
        balanceChange: 0,
        socialCapitalChange: -15,
        archetype: "avoider",
        feedbackText: "Connection was ruined and the bridge is burned.",
        nextScene: "scene_6"
      },
      {
        text: "Book the high-end restaurant. The food is average, but the lighting is flawless. I need to look like I have it all together.",
        balanceChange: -45000,
        socialCapitalChange: 5,
        archetype: "flexer",
        feedbackText: "You looked wealthy, but the bill hurt your soul.",
        nextScene: "scene_6"
      },
      {
        text: "Take her to a nice, quiet, reasonably priced café. Explain that you value genuine connection over loud aesthetics.",
        balanceChange: -12000,
        socialCapitalChange: 15,
        archetype: "stealthSaver",
        feedbackText: "She respects the honesty and the deep conversation.",
        nextScene: "scene_6"
      },
      
    ]
  },
  {
    id: "scene_6",
    title: "Episode 6: The Windfall",
    sequence: [
      {
        type: "interlude",
        text: [
          "You survive the date, but the month is dragging.",
          "Suddenly, a miracle happens.",
          "A gig you did months ago finally pays up. A crisp ₦50,000 hits your account."
        ],
        image: "/images/scene6/genzmale(small).60c8aab651.jpg",
        desktopImage: "/images/scene6/genzmale(big).29585be360.jpg"
      },
      {
        type: "narration",
        text: [
          "The alert drops. ₦50,000.",
          "It feels like you can finally breathe."
        ],
        image: "/images/scene6/genzmale(small).60c8aab651.jpg",
        desktopImage: "/images/scene6/genzmale(big).29585be360.jpg"
      },
      {
        type: "decision",
        text: [
          "But how long will that breath last?",
          "Money that comes easy leaves easier if you don't give it a job. What do you do with the cash?"
        ],
        image: "/images/scene6/genzmale(small).60c8aab651.jpg",
        desktopImage: "/images/scene6/genzmale(big).29585be360.jpg"
      }
    ],
    options: [
      {
        text: "Use 30k to buy a course and a premium software subscription that will help you work faster and earn more.",
        balanceChange: -30000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "Investing in your own growth is top-tier.",
        nextScene: "scene_7"
      },
      {
        text: "We are eating good tonight! Buy a new pair of sneakers and order takeout. I deserve a reward.",
        balanceChange: -40000,
        socialCapitalChange: 5,
        archetype: "flexer",
        feedbackText: "You enjoyed the night, but the money vanished fast.",
        nextScene: "scene_7"
      },
      {
        text: "Immediately transfer 40k to a locked, high-yield savings account before your eyes even get used to seeing it.",
        balanceChange: +40000, 
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Cash locked away safely. Future you is grateful.",
        nextScene: "scene_7"
      },
      
    ]
  },
  {
    id: "scene_7",
    title: "Episode 7: The \"Sure Odds\" ",
    sequence: [
      {
        type: "interlude",
        text: [
          "You’re feeling decent, but then you open X.",
          "Everyone is a crypto millionaire or a real estate guru.",
          "FOMO (Fear Of Missing Out) grips you tightly."
        ],
        image: "/images/scene7/genzmale(small).77db0d4e62.jpg",
        desktopImage: "/images/scene7/genzmale(big).03908d3957.jpg"
      },
      {
        type: "narration",
        text: [
          "A guy you haven't spoken to since university replies to your WhatsApp status.",
          "He pitches you a \"guaranteed\" forex signal group that costs 30k to join, promising to double your money by Friday."
        ],
        image: "/images/scene7/genzmale(small).77db0d4e62.jpg",
        desktopImage: "/images/scene7/genzmale(big).03908d3957.jpg"
      },
      {
        type: "decision",
        text: [
          "He posts screenshots of luxury cars.",
          "Are you taking the risk?"
        ],
        image: "/images/scene7/genzmale(small).77db0d4e62.jpg",
        desktopImage: "/images/scene7/genzmale(big).03908d3957.jpg"
      }
    ],
    options: [
      {
        text: "Send the 30k. I need to make money fast, and this guy looks like he's balling.",
        balanceChange: -30000,
        socialCapitalChange: -10,
        archetype: "flexer",
        feedbackText: "You got scammed. Your pride just took a big blow.",
        nextScene: "scene_8"
      },
      {
        text: "Say \"I'll think about it\" and spend three days stressing about whether you should do it.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "Turned out to be a scam, but you also wasted precious mental energy.",
        nextScene: "scene_8"
      },
      {
        text: "Block and delete. There are no shortcuts. I'll put my money in index funds when I'm ready.",
        balanceChange: 0,
        socialCapitalChange: 5,
        archetype: "stealthSaver",
        feedbackText: "Turned out to be a scam. You just protected your peace and your capital.",
        nextScene: "scene_8"
      },
      
    ]
  },
  {
    id: "scene_8",
    title: "Episode 8: Social Capital vs. Cash",
    sequence: [
      {
        type: "interlude",
        text: [
          "The end of the month is near.",
          "You are battered, bruised, but still standing.",
          "Then, the ultimate Nigerian test of financial discipline arrives."
        ],
        image: "/images/scene8/genzmale(small).9285141ec0.jpg",
        desktopImage: "/images/scene8/genzmale(big).e51d8c2324.jpg"
      },
      {
        type: "narration",
        text: [
          "Your friend is getting married. The Aso-Ebi (plus sewing the kaftan) is 60k.",
          "Plus travel, it’s going to cost a fortune."
        ],
        image: "/images/scene8/genzmale(small).9285141ec0.jpg",
        desktopImage: "/images/scene8/genzmale(big).e51d8c2324.jpg"
      },
      {
        type: "decision",
        text: [
          "But this friend has been there for you in the past.",
          "How are you showing up?"
        ],
        image: "/images/scene8/genzmale(small).9285141ec0.jpg",
        desktopImage: "/images/scene8/genzmale(big).e51d8c2324.jpg"
      }
    ],
    options: [
      {
        text: "Form a fake emergency, send a 5k wedding gift, and stay far away to save money.",
        balanceChange: -5000,
        socialCapitalChange: -25,
        archetype: "stealthSaver",
        feedbackText: "You saved but also did major damage to a real friendship.",
        nextScene: "scene_9"
      },
      {
        text: "Pay for everything. Put it on credit if you have to. I need the pictures for the gram.",
        balanceChange: -80000,
        socialCapitalChange: 20,
        archetype: "flexer",
        feedbackText: "You stole the show, but you're drowning in debt.",
        nextScene: "scene_9"
      },
      {
        text: "Buy the 5k cap only, wear a nice traditional outfit you already own, and show up to support him.",
        balanceChange: -10000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "True friends don't care what you wear.",
        nextScene: "scene_9"
      },
      
    ]
  },
  {
    id: "scene_9",
    title: "Episode 9: The Hardware Crash",
    sequence: [
      {
        type: "interlude",
        text: [
          "You survived the wedding weekend.",
          "You are literally counting the days until the new month.",
          "And then... life happens."
        ],
        image: "/images/scene9/genzmale(small).jpg",
        desktopImage: "/images/scene9/genzmale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "Disaster strikes. You drop your phone, and the screen goes completely black."
        ],
        image: "/images/scene9/genzmale(small).jpg",
        desktopImage: "/images/scene9/genzmale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "The repair guy says it’s going to cost 40k to fix, and you need it to communicate with clients.",
          "What is your move?"
        ],
        image: "/images/options-screen-genz-male.jpg",
        desktopImage: "/images/options-big-screen-genz-male.jpg"
      }
    ],
    options: [
      {
        text: "Take out a high-interest loan from an app to fix it so you don't have to touch your savings.",
        balanceChange: 0,
        socialCapitalChange: -20,
        archetype: "avoider",
        feedbackText: "You couldn't pay back on time and the loan app starts messaging your contacts. Huge mistake!",
        nextScene: "scene_10"
      },
      {
        text: "Buy a cheap \"Nokia torch\" for 5k to receive calls and hustle from your laptop until you can comfortably afford the repair.",
        balanceChange: -5000,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "You downgraded your tech, but kept your cash flowing.",
        nextScene: "scene_10"
      },
      {
        text: "Dip into your savings/emergency fund to fix it immediately. This is exactly what that money is for.",
        balanceChange: -40000,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "You just averted a crisis smoothly thanks to your savings.",
        nextScene: "scene_10"
      },
      
      
    ]
  },
  {
    id: "scene_10",
    title: "Episode 10: The Mirror",
    sequence: [
      {
        type: "interlude",
        text: [
          "It’s the 31st. You’ve made choices, you’ve made sacrifices.",
          "You are sitting in your room, looking back at the last 30 days."
        ],
        image: "/images/scene10/genzmale(small).5cc64639ff.jpg",
        desktopImage: "/images/scene10/genzmale(big).dab0d81ba0.jpg"
      },
      {
        type: "narration",
        text: [
          "You look at your bank app one last time for the month.",
          "You realize that making money is only 20% of the game. Keeping it and growing it is the other 80%."
        ],
        image: "/images/scene10/genzmale(small).5cc64639ff.jpg",
        desktopImage: "/images/scene10/genzmale(big).dab0d81ba0.jpg"
      },
      {
        type: "decision",
        text: [
          "How are you feeling going into the new month?"
        ],
        image: "/images/scene10/genzmale(small).5cc64639ff.jpg",
        desktopImage: "/images/scene10/genzmale(big).dab0d81ba0.jpg"
      }
    ],
    options: [
      {
        text: "\"I survived. Let's just hope next month is magically better somehow. Maybe someone will dash me money.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "avoider",
        feedbackText: "Relying on luck is a dangerous game.",
        nextScene: "results"
      },
      {
        text: "\"I need a system. No more guessing, no more trying to look rich. It's time to build actual wealth.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "hustler",
        feedbackText: "A true mindset shift.",
        nextScene: "results"
      },
      {
        text: "\"I looked good, I went to the best parties, but I am exhausted and broke. Something has to change.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "flexer",
        feedbackText: "Self-awareness is the first step to fixing the leak.",
        nextScene: "results"
      }
    ]
  }
];


export const genZFemaleStory = [
  {
    id: "scene_1",
    title: "Episode 1: The Wake-Up Call",
    sequence: [
      {
        type: "interlude",
        text: [
          "Welcome to adulthood.",
          "You are 25, ambitious, and trying to build your empire, but right now, you’re just trying to survive the month while maintaining your peace.",
          "You have exactly ₦100,000 to your name.",
          "Your network is decent, but your margin for error is zero. The pressure to look good, do good, and be good is heavy."
        ],
        image: "/images/scene1/Gen-z-female.jpg",
        desktopImage: "/images/scene1/Gen-z-female(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You open your phone. The notifications are piling up—an Instagram reel of someone your age buying a house, an email you’re ignoring...",
          "...and a push notification from your bank.",
          "You open the app. The balance is sitting exactly at ₦100,000.",
          "It’s enough to survive, but one wrong move and you’re eating noodles by the 20th."
        ],
        image: "/images/scene1/Gen-z-female.jpg",
        desktopImage: "/images/scene1/Gen-z-female(big).jpg"
      },
      {
        type: "decision",
        text: [
          "What’s your first move?"
        ],
        image: "/images/options-screen-genz-female.jpg",
        desktopImage: "/images/options-big-screen-genz-female.jpg"
      }
    ],
    options: [
      {
        text: "Close the apps. If I don't look at it, it’s not real. Turn on 'Do Not Disturb' and go back to sleep.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "Procrastination kills momentum. You just lost valuable time.",
        nextScene: "scene_2"
      },
      {
        text: "Lock in. Reply to those freelance emails, follow up on invoices, and spend 20 minutes blocking out your budget for the month.",
        balanceChange: 15000,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "A client finally pays a small deposit. Great start.",
        nextScene: "scene_2"
      },
      {
        text: "Open the notes app and brutally calculate how to survive on absolute minimums. Unfollow all the aesthetic influencers immediately.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "stealthSaver",
        feedbackText: "You're saving money, but starting the month with a scarcity mindset.",
        nextScene: "scene_2"
      }
    ]
  },
  {
    id: "scene_2",
    title: "Episode 2: The 'Soft Life' Brunch",
    sequence: [
      {
        type: "interlude",
        text: [
          "You make it through the first few days of the month.",
          "You’re drinking homemade juice and dodging traffic.",
          "By Friday, the timeline is flooded with fine dining pictures, and the temptation to live the 'Soft Life' is calling."
        ],
        image: "/images/scene2/genzfemale(small).db31fc7b0e.jpg",
        desktopImage: "/images/scene2/genzfemale(bigger).eb0220ae64.jpg"      
      },
      {
        type: "narration",
        text: [
          "Your phone buzzes. \"The Soft Life Babes 🥂\" group chat is going off.",
          "The girls are planning a Sunday brunch at that new aesthetic spot with the flower wall.",
          "The cocktails are 15k minimum, and the food portions are tiny, but the pictures will be flawless."
        ],
        image: "/images/scene2/genzfemale(small).db31fc7b0e.jpg",
        desktopImage: "/images/scene2/genzfemale(bigger).eb0220ae64.jpg"      
      },
      {
        type: "decision",
        text: [
          "You check your balance.",
          "What do you do?"
        ],
        image: "/images/scene2/genzfemale(small).db31fc7b0e.jpg",
        desktopImage: "/images/scene2/genzfemale(bigger).eb0220ae64.jpg"
      }
    ],
    options: [
      {
        text: "Mute the group chat and ghost them. You stay home and do a DIY spa day.",
        balanceChange: 0,
        socialCapitalChange: -15,
        archetype: "stealthSaver",
        feedbackText: "You saved money, but the girls think you're distancing yourself. Your network weakens.",
        nextScene: "scene_3"
      },
      {
        text: "Drop the \"I'm there\" text. I need content, and I can’t be the only one missing out. I'll figure out the money later.",
        balanceChange: -35000,
        socialCapitalChange: 15,
        archetype: "flexer",
        feedbackText: "Great networking and content, but terrible budgeting.",
        nextScene: "scene_3"
      },
      {
        text: "Suggest a cute, low-key café instead. \"Babes, let's go somewhere cozy where we can actually talk and catch up properly.\"",
        balanceChange: -10000,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "You kept the connection alive without breaking the bank.",
        nextScene: "scene_3"
      },
      
    ]
  },
  {
    id: "scene_3",
    title: "Episode 3: Sisterly",
    sequence: [
      {
        type: "interlude",
        text: [
          "The weekend fades into Monday. You’re feeling the weight of expectations.",
          "Then, the family group chat pings."
        ],
        image: "/images/scene3/genzfemale(small).jpg",
        desktopImage: "/images/scene3/genzfemale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You get a text from your younger sister who is still in uni.",
          "\"Big sis, things are tight, I need a quick 20k for a school project.\"",
          "You know for a fact the project is 5k, and the rest is for her to fix her nails for a departmental dinner."
        ],
        image: "/images/scene3/genzfemale(small).jpg",
        desktopImage: "/images/scene3/genzfemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "How do you respond to her?"
        ],
        image: "/images/options-screen-genz-female.jpg",
        desktopImage: "/images/options-big-screen-genz-female.jpg"
      }
    ],
    options: [
      {
        text: "Send exactly 5k with the caption \"For the project. Read your books.\" Boundaries are boundaries.",
        balanceChange: -5000,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Strict boundaries established. Your wallet thanks you.",
        nextScene: "scene_4"
      },
      {
        text: "Send the full 20k. I'm the big sister; I have to make sure my baby girl is looking good.",
        balanceChange: -20000,
        socialCapitalChange: 10,
        archetype: "flexer",
        feedbackText: "You maintained the 'big sister' image, but it cost you heavily.",
        nextScene: "scene_4"
      },
      
      {
        text: "Ignore the message for a day, then tell her your bank token is blocked.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "She knows you're lying. Trust drops.",
        nextScene: "scene_4"
      }
    ]
  },
  {
    id: "scene_4",
    title: "Episode 4: The Pitch",
    sequence: [
      {
        type: "interlude",
        text: [
          "Mid-month approaches. An opportunity knocks.",
          "A brand reaches out to you for a freelance gig—maybe content creation, maybe virtual assistance.",
          "They thought of you because your Social Capital is solid."
        ],
        image: "/images/scene4/genzfemale(small).jpg",
        desktopImage: "/images/scene4/genzfemale(big).jpg"      
      },
      {
        type: "narration",
        text: [
          "You get on a call with the brand manager.",
          "They ask for your rate."
        ],
        image: "/images/scene4/genzfemale(small).jpg",
        desktopImage: "/images/scene4/genzfemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "This is your moment to earn, but imposter syndrome is screaming in your ear.",
          "How do you handle the pitch?"
        ],
        image: "/images/options-screen-genz-female.jpg",
        desktopImage: "/images/options-big-screen-genz-female.jpg"
      }
    ],
    options: [
      {
        text: "Over-promise aggressively. Claim you have a whole team behind you and demand 150k.",
        balanceChange: 0,
        socialCapitalChange: -20,
        archetype: "flexer",
        feedbackText: "You lost the gig. They saw right through the lie and cut contact.",
        nextScene: "scene_5"
      },
      {
        text: "Panic and lowball yourself. Tell them you'll do it for 20k just to make sure you get the gig.",
        balanceChange: 20000,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "You got the gig. But they refuse to rate your work higher next time.",
        nextScene: "scene_5"
      },
      {
        text: "Pitch your actual value confidently. Frame it as an investment for their brand. Ask for 80k.",
        balanceChange: 80000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "You got the gig! You've just established yourself as a premium professional.",
        nextScene: "scene_5"
      },
      
    ]
  },
  {
    id: "scene_5",
    title: "Episode 5: Beauty Tax",
    sequence: [
      {
        type: "interlude",
        text: [
          "The hustle is exhausting. You feel you need a companion.",
          "You have a first date tonight with a guy who seems really put-together.",
          "But getting ready for a date as a woman is a financial sport."
        ],
        image: "/images/scene5/genzfemale(small).4b6ec5ab23.jpg",
        desktopImage: "/images/scene5/genzfemale(big).c0c999eab7.jpg"
      },
      {
        type: "narration",
        text: [
          "The date is tonight. He is picking up the dinner tab...",
          "...but your roots are grown out, your nails are chipped, and you feel like you have nothing to wear."
        ],
        image: "/images/scene5/genzfemale(small).4b6ec5ab23.jpg",
        desktopImage: "/images/scene5/genzfemale(big).c0c999eab7.jpg"
      },
      {
        type: "decision",
        text: [
          "The pressure to look effortless is extremely expensive.",
          "What is your plan?"
        ],
        image: "/images/scene5/genzfemale(small).4b6ec5ab23.jpg",
        desktopImage: "/images/scene5/genzfemale(big).c0c999eab7.jpg"
      }
    ],
    options: [
      {
        text: "Stare at your closet, get overwhelmed by how expensive things are, and text him that you have a \"migraine\" to cancel.",
        balanceChange: 0,
        socialCapitalChange: -15,
        archetype: "avoider",
        feedbackText: "The date is ruined and the bridge burned.",
        nextScene: "scene_6"
      },
      {
        text: "Rush to the salon. Get a fresh wig install, new acrylics, and buy a new Zara top. I need to look flawless.",
        balanceChange: -45000,
        socialCapitalChange: 5,
        archetype: "flexer",
        feedbackText: "You looked flawless, but your account is crying.",
        nextScene: "scene_6"
      },
      {
        text: "Do your own makeup, slick your natural hair into a sleek bun, and wear that stunning dress you bought two years ago.",
        balanceChange: -2000,
        socialCapitalChange: 15,
        archetype: "stealthSaver",
        feedbackText: "You show up radiant and relaxed, not stressed about money. Only paid 2k for transport.",
        nextScene: "scene_6"
      },
      
    ]
  },
  {
    id: "scene_6",
    title: "Episode 6: The Windfall",
    sequence: [
      {
        type: "interlude",
        text: [
          "You survive the week.",
          "Suddenly, a miracle happens. A gig you did months ago finally pays up.",
          "A crisp ₦50,000 hits your account."
        ],
        image: "/images/scene6/genzfemale(small).79ac52e480.jpg",
        desktopImage: "/images/scene6/genzfemale(big).16cca61cde.jpg"
      },
      {
        type: "narration",
        text: [
          "The alert drops. ₦50,000.",
          "It feels like you can finally breathe."
        ],
        image: "/images/scene6/genzfemale(small).79ac52e480.jpg",
        desktopImage: "/images/scene6/genzfemale(big).16cca61cde.jpg"
      },
      {
        type: "decision",
        text: [
          "But how long will that breath last?",
          "What are you doing with the extra cash?"
        ],
        image: "/images/scene6/genzfemale(small).79ac52e480.jpg",
        desktopImage: "/images/scene6/genzfemale(big).16cca61cde.jpg"
      }
    ],
    options: [
      {
        text: "Use 30k to buy a high-income skill course or pay for a premium software that helps you organize your side hustle.",
        balanceChange: -30000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "Investing in your own growth is top-tier.",
        nextScene: "scene_7"
      },
      {
        text: "We are eating good tonight! Order that skincare set sitting in your cart and buy premium takeout. Treat yourself!",
        balanceChange: -40000,
        socialCapitalChange: 5,
        archetype: "flexer",
        feedbackText: "You treated yourself, but the money vanished fast.",
        nextScene: "scene_7"
      },
      {
        text: "Immediately transfer 40k to a locked, high-yield savings account before your eyes even get used to seeing it.",
        balanceChange: +40000, 
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Cash locked away safely. Future you is grateful.",
        nextScene: "scene_7"
      },
      
    ]
  },
  {
    id: "scene_7",
    title: "Episode 7: The 'Boss Babe' Masterclass",
    sequence: [
      {
        type: "interlude",
        text: [
          "You’re feeling decent, but then you open TikTok.",
          "Everyone is a \"Boss Babe\" dropshipper making 6-figures.",
          "FOMO (Fear Of Missing Out) grips you tightly."
        ],
        image: "/images/scene7/genzfemale(small).344bc1e780.jpg",
        desktopImage: "/images/scene7/genzfemale(big).3a1ca2e343.jpg"
      },
      {
        type: "narration",
        text: [
          "A girl you know from university is posting screenshots of her \"hair importation\" business.",
          "She pitches her \"guaranteed\" masterclass that costs 30k to join, promising to teach you how to double your money by next week."
        ],
        image: "/images/scene7/genzfemale(small).344bc1e780.jpg",
        desktopImage: "/images/scene7/genzfemale(big).3a1ca2e343.jpg"
      },
      {
        type: "decision",
        text: [
          "Are you paying for the masterclass?"
        ],
        image: "/images/scene7/genzfemale(small).344bc1e780.jpg",
        desktopImage: "/images/scene7/genzfemale(big).3a1ca2e343.jpg"
      }
    ],
    options: [
      {
        text: "Send the 30k. I need another stream of income fast, and her aesthetic is so luxurious.",
        balanceChange: -30000,
        socialCapitalChange: -10,
        archetype: "flexer",
        feedbackText: "The class is just basic YouTube info. Scammed.",
        nextScene: "scene_8"
      },
      {
        text: "Add it to your bookmarks and spend three days stressing about whether you should do it.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "The class was a scam but you just wasted mental energy on overthinking.",
        nextScene: "scene_8"
      },
      {
        text: "Block and delete. There are no shortcuts. I'll put my money in index funds or my own established business when I'm ready.",
        balanceChange: 0,
        socialCapitalChange: 5,
        archetype: "stealthSaver",
        feedbackText: "The class was a scam. You just protected your peace and your capital.",
        nextScene: "scene_8"
      },
      
    ]
  },
  {
    id: "scene_8",
    title: "Episode 8: Social Capital vs. Cash",
    sequence: [
      {
        type: "interlude",
        text: [
          "The end of the month is near. You are battered but standing.",
          "Then, the ultimate Nigerian woman test of financial discipline arrives: The Wedding."
        ],
        image: "/images/scene8/genzfemale(small).7a02213e15.jpg",
        desktopImage: "/images/scene8/genzfemale(big).591e2f4989.jpg"
      },
      {
        type: "narration",
        text: [
          "Your friend is getting married. The Aso-Ebi (wedding lace) is 40k. The bridal shower contribution is 20k.",
          "Plus the makeup artist (MUA) and Gele tying. It’s going to cost a fortune."
        ],
        image: "/images/scene8/genzfemale(small).7a02213e15.jpg",
        desktopImage: "/images/scene8/genzfemale(big).591e2f4989.jpg"
      },
      {
        type: "decision",
        text: [
          "But this friend has been there for you in the past.",
          "How are you showing up?"
        ],
        image: "/images/scene8/genzfemale(small).7a02213e15.jpg",
        desktopImage: "/images/scene8/genzfemale(big).591e2f4989.jpg"
      }
    ],
    options: [
      {
        text: "Tell her you have a work emergency, send a 5k wedding gift, and stay far away to save money.",
        balanceChange: -5000,
        socialCapitalChange: -25,
        archetype: "stealthSaver",
        feedbackText: "You saved money but just caused a major damage to a real friendship.",
        nextScene: "scene_9"
      },
      {
        text: "Pay for everything. Book the celebrity MUA. I need to be on the \"Aso-Ebi Bella\" page.",
        balanceChange: -80000,
        socialCapitalChange: 20,
        archetype: "flexer",
        feedbackText: "You stole the show on social media, but you're officially broke.",
        nextScene: "scene_9"
      },
      {
        text: "Buy the Aso-Ebi, but skip the bridal shower trip. Do your own makeup and tie your own Gele to show up and support her.",
        balanceChange: -40000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "True friends respect your hustle and your boundaries.",
        nextScene: "scene_9"
      },
      
    ]
  },
  {
    id: "scene_9",
    title: "Episode 9: The Hardware Crash",
    sequence: [
      {
        type: "interlude",
        text: [
          "You survived the wedding weekend.",
          "You are literally counting the days until the new month. And then... life happens."
        ],
        image: "/images/scene9/genzfemale(small).jpg",
        desktopImage: "/images/scene9/genzfemale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "Disaster strikes. You drop your phone, and the screen goes completely black.",
          "The repair guy at Computer Village says it’s going to cost 40k to fix, and you need it to communicate with clients and friends."
        ],
        image: "/images/scene9/genzfemale(small).jpg",
        desktopImage: "/images/scene9/genzfemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "What is your move?"
        ],
        image: "/images/options-screen-genz-female.jpg",
        desktopImage: "/images/options-big-screen-genz-female.jpg"
      }
    ],
    options: [
      {
        text: "Take out a high-interest loan from an app to fix it so you don't have to touch your savings.",
        balanceChange: 0,
        socialCapitalChange: -20,
        archetype: "avoider",
        feedbackText: "You couldn't pay back on time and the loan app starts threatening to message your contacts. Huge mistake.",
        nextScene: "scene_10"
      },
      {
        text: "Buy a cheap \"Nokia torch\" for 5k to receive calls and hustle from your laptop until you can comfortably afford the repair.",
        balanceChange: -5000,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "You downgraded your tech, but kept your cash flowing.",
        nextScene: "scene_10"
      },
      {
        text: "Dip into your savings/emergency fund to fix it immediately. This is exactly what that money is for.",
        balanceChange: -40000,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "You just averted a crisis smoothly thanks to your savings.",
        nextScene: "scene_10"
      }
    ]
  },
  {
    id: "scene_10",
    title: "Episode 10: The Mirror",
    sequence: [
      {
        type: "interlude",
        text: [
          "It’s the 31st. You’ve made choices, you’ve made sacrifices.",
          "You are sitting in your room, looking at your reflection in the mirror."
        ],
        image: "/images/scene10/genzfemale(small).jpg",
        desktopImage: "/images/scene10/genzfemale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You look at your bank app one last time for the month.",
          "You realize that making money is only 20% of the game. Keeping it and growing it is the other 80%."
        ],
        image: "/images/scene10/genzfemale(small).jpg",
        desktopImage: "/images/scene10/genzfemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "How are you feeling going into the new month?"
        ],
        image: "/images/options-screen-genz-female.jpg",
        desktopImage: "/images/options-big-screen-genz-female.jpg"
      }
    ],
    options: [
      {
        text: "\"I survived. Let's just hope next month is magically better somehow. Maybe a miracle will happen.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "avoider",
        feedbackText: "Relying on miracles is a dangerous financial plan.",
        nextScene: "results" 
      },
      {
        text: "\"I need a system. No more guessing, no more trying to keep up with the Soft Life timeline. It's time to build actual wealth.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "hustler",
        feedbackText: "A true mindset shift.",
        nextScene: "results" 
      },
      {
        text: "\"I looked gorgeous, I went to the best brunches, but I am exhausted and my account is bleeding. Something has to change.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "flexer",
        feedbackText: "Self-awareness is the first step to fixing the leak.",
        nextScene: "results" 
      }
    ]
  }
];


export const genAlphaMaleStory = [
  {
    id: "scene_1",
    title: "Episode 1: The Alert",
    sequence: [
      {
        type: "interlude",
        text: [
          "Welcome to the real world... almost.",
          "You are in secondary school, and your parents just sent your monthly allowance to your student account.",
          "You have exactly ₦10,000. To a teenager, that’s wealth. To a young boss, it’s capital.",
          "Your goal is to survive the term, keep your Reputation high, and not go broke trying to impress people who don't even pay their own bills yet."
        ],
        image: "/images/scene1/Gen-alpha.jpg",
        desktopImage: "/images/scene1/Gen-alpha(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You check your banking app. The ₦10,000 is sitting right there. It feels good.",
          "But the class WhatsApp group is already buzzing with plans for the weekend."
        ],
        image: "/images/scene1/Gen-alpha.jpg",
        desktopImage: "/images/scene1/Gen-alpha(big).jpg"
      },
      {
        type: "decision",
        text: [
          "What’s your first move?"
        ],
        image: "/images/options-screen-genalpha-male.jpg",
        desktopImage: "/images/options-big-screen-genalpha-male.jpg"
      }
    ],
    options: [
      {
        text: "Swipe away the notification. Money is for spending, right? I'll just spend it as things come up until it finishes.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "No plan means you'll likely spend on the wrong things.",
        nextScene: "scene_2"
      },
      {
        text: "Lock in. Open a notebook and split the money: some for school lunch, some for weekend outings, and some hidden away for emergencies.",
        balanceChange: 0,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "Being organized makes you less stressed.",
        nextScene: "scene_2"
      },
      {
        text: "Immediately hide the app and swear you won't touch a single Naira this week. It's time to be extremely stingy.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "stealthSaver",
        feedbackText: "Starting the month with a hoarding mindset ruins your vibe.",
        nextScene: "scene_2"
      }
    ]
  },
  {
    id: "scene_2",
    title: "Episode 2: The After-School Hangout",
    sequence: [
      {
        type: "interlude",
        text: [
          "The weekend passes, and you are back in school.",
          "It's Friday afternoon, and the final bell just rang. Everyone is excited."
        ],
        image: "/images/scene2/genalphamale(small).jpg",
        desktopImage: "/images/scene2/genalphamale(big).jpg"      
      },
      {
        type: "narration",
        text: [
          "The \"big boys\" in your class are planning to walk down to that popular fast-food spot down the street.",
          "It’s where everyone goes to hang out and be seen in their uniforms.",
          "Buying a full meal there is expensive, but if you don't buy anything, the security guard might ask you to leave."
        ],
        image: "/images/scene2/genalphamale(small).jpg",
        desktopImage: "/images/scene2/genalphamale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "Are you going with them?"
        ],
        image: "/images/options-screen-genalpha-male.jpg",
        desktopImage: "/images/options-big-screen-genalpha-male.jpg"
      }
    ],
    options: [
      {
        text: "Go with them, but just buy a bottle of water or a small meat pie. Sit down, join the jokes, and enjoy the company without overspending.",
        balanceChange: -800,
        socialCapitalChange: 10,
        archetype: "hustler",
        feedbackText: "You are part of the group, and your wallet is safe.",
        nextScene: "scene_3"
      },
      {
        text: "Follow them, order a big meal with extra chicken, and make sure everyone sees you paying for it. I need to show my levels.",
        balanceChange: -3500,
        socialCapitalChange: 15,
        archetype: "flexer",
        feedbackText: "The boys hype you up, but your account is crying.",
        nextScene: "scene_3"
      },
      
      {
        text: "Tell them you're going straight home. You skip the hangout completely because you are too afraid of being tempted to spend.",
        balanceChange: 0,
        socialCapitalChange: -15,
        archetype: "avoider",
        feedbackText: "You saved money, but missed out on all the jokes and bonding.",
        nextScene: "scene_3"
      }
    ]
  },
  {
    id: "scene_3",
    title: "Episode 3: The Tuck Shop",
    sequence: [
      {
        type: "interlude",
        text: [
          "Monday morning.",
          "The bell rings for break time, and everyone rushes to the school tuck shop.",
          "The smell of hot food is a literal weapon against your wallet."
        ],
        image: "/images/scene3/genalphamale(small).jpg",
        desktopImage: "/images/scene3/genalphamale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You are at the front of the line. You have cash for lunch.",
          "A classmate comes up behind you, taps your shoulder, and says, \"Boss, do my own na! Just one pie and a drink.\""
        ],
        image: "/images/scene3/genalphamale(small).jpg",
        desktopImage: "/images/scene3/genalphamale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "How do you handle the pressure?"
        ],
        image: "/images/options-screen-genalpha-male.jpg",
        desktopImage: "/images/options-big-screen-genalpha-male.jpg"
      }
    ],
    options: [
      {
        text: "Panic, step out of the line entirely, and walk away hungry so you don't have to face the pressure of saying no.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "People think you're acting weird, and you are still hungry.",
        nextScene: "scene_4"
      },
      {
        text: "Buy lunch for him. I'm a big man today, and I don't want him to think I'm broke.",
        balanceChange: -1500,
        socialCapitalChange: 10,
        archetype: "flexer",
        feedbackText: "He praises you, but you just spent tomorrow's lunch money.",
        nextScene: "scene_4"
      },
      {
        text: "Smile and say, \"My guy, my budget is tight today. I only have enough for myself.\" Buy only your own food.",
        balanceChange: -500,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Honest and firm. He respects it and moves on.",
        nextScene: "scene_4"
      },
      
    ]
  },
  {
    id: "scene_4",
    title: "Episode 4: The School Hustle",
    sequence: [
      {
        type: "interlude",
        text: [
          "Later that week, you realize being broke at school is not a lifestyle.",
          "An opportunity shows up during a free period."
        ],
        image: "/images/scene4/genalphamale(small).5203a6ebd0.jpg",
        desktopImage: "/images/scene4/genalphamale(big).fcd73364da.jpg"
      },
      {
        type: "narration",
        text: [
          "A classmate who is terrible at art and design asks if you can help him draw a diagram for his biology project.",
          "He knows you are really good at it."
        ],
        image: "/images/scene4/genalphamale(small).5203a6ebd0.jpg",
        desktopImage: "/images/scene4/genalphamale(big).fcd73364da.jpg"
      },
      {
        type: "decision",
        text: [
          "This is your chance to turn a skill into cash. What do you say?"
        ],
        image: "/images/scene4/genalphamale(small).5203a6ebd0.jpg",
        desktopImage: "/images/scene4/genalphamale(big).fcd73364da.jpg"
      }
    ],
    options: [
      {
        text: "Just do it for free because you feel too shy to ask a classmate for money.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "You just lost a chance to make money.",
        nextScene: "scene_5"
      },
      {
        text: "Try to overcharge him aggressively. Demand ₦4,000 because you know the deadline is tomorrow and he's desperate.",
        balanceChange: 0,
        socialCapitalChange: -20,
        archetype: "flexer",
        feedbackText: "He calls you greedy, tells everyone, and ends up drawing it himself.",
        nextScene: "scene_5"
      }, 
      {
        text: "Tell him straight up, \"I can do it, but I'll charge you ₦1,000 for my time.\" A fair price for a good job.",
        balanceChange: 1000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "He pays, and you establish yourself as a smart guy who does business.",
        nextScene: "scene_5"
      },
    ]
  },
  {
    id: "scene_5",
    title: "Episode 5: The Crush",
    sequence: [
      {
        type: "interlude",
        text: [
          "You're walking home from school.",
          "There's a girl you've been wanting to talk to. She's standing by the school gate waiting to be picked up."
        ],
        image: "/images/scene5/genalphamale(small).jpg",
        desktopImage: "/images/scene5/genalphamale(big).png"
      },
      {
        type: "narration",
        text: [
          "This is your moment. You want to walk up to her, but you feel like you need to impress her first.",
          "You have some cash left."
        ],
        image: "/images/scene5/genalphamale(small).jpg",
        desktopImage: "/images/scene5/genalphamale(big).png"
      },
      {
        type: "decision",
        text: [
          "How do you approach the situation?"
        ],
        image: "/images/options-screen-genalpha-male.jpg",
        desktopImage: "/images/options-big-screen-genalpha-male.jpg"
      }
    ],
    options: [
      {
        text: "Stare at her from a distance and walk home in silence.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "Missed opportunity.",
        nextScene: "scene_6"
      },
      {
        text: "Run across the street to buy two expensive snacks and hand her one. You need to look like you have money.",
        balanceChange: -3000,
        socialCapitalChange: 10,
        archetype: "flexer",
        feedbackText: "She takes it, but that was a huge chunk of your allowance.",
        nextScene: "scene_6"
      },
      {
        text: "Just walk up, confidently say hi, and strike up a funny conversation. Humor and confidence are free.",
        balanceChange: 0,
        socialCapitalChange: 15,
        archetype: "stealthSaver",
        feedbackText: "She actually enjoys talking to you, and you look confident.",
        nextScene: "scene_6"
      },
      
    ]
  },
  {
    id: "scene_6",
    title: "Episode 6: The Windfall",
    sequence: [
      {
        type: "interlude",
        text: [
          "The weekend hits.",
          "It's a family event, and your favorite Auntie is there.",
          "As she is leaving, she shakes your hand and leaves a folded note in your palm. A crisp ₦5,000."
        ],
        image: "/images/scene6/genalphamale(small).d30eb0bbd0.jpg",
        desktopImage: "/images/scene6/genalphamale(big).6c59d95879.jpg"
      },
      {
        type: "narration",
        text: [
          "You unfold the note secretly. ₦5,000! Free money.",
          "Your brain instantly starts calculating all the things you denied yourself this week."
        ],
        image: "/images/scene6/genalphamale(small).d30eb0bbd0.jpg",
        desktopImage: "/images/scene6/genalphamale(big).6c59d95879.jpg"
      },
      {
        type: "decision",
        text: [
          "What do you do with the blessing?"
        ],
        image: "/images/scene6/genalphamale(small).d30eb0bbd0.jpg",
        desktopImage: "/images/scene6/genalphamale(big).6c59d95879.jpg"
      }
    ],
    options: [
      {
        text: "We are feasting! Buy junk food, order a pizza, and upgrade your avatar in your favorite mobile game. Easy come, easy go!",
        balanceChange: -4500,
        socialCapitalChange: 5,
        archetype: "flexer",
        feedbackText: "You had a great time, but the money is mostly gone.",
        nextScene: "scene_7"
      },
      {
        text: "Transfer ₦4,000 to your savings account immediately before you are tempted to touch it.",
        balanceChange: +4000,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Cash locked away safely.",
        nextScene: "scene_7"
      },
      {
        text: "Use ₦3,000 to buy sweets and biscuits in bulk from the market so you can resell them at school on Monday for a profit.",
        balanceChange: -3000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "Investing in a small business is a golden move.",
        nextScene: "scene_7"
      }
    ]
  },
  {
    id: "scene_7",
    title: "Episode 7: Get Rich Quick",
    sequence: [
      {
        type: "interlude",
        text: [
          "You are scrolling social media on Sunday evening.",
          "An ad pops up from a guy driving a fancy car, talking directly to \"young hustlers.\""
        ],
        image: "/images/scene7/genalphamale(small).jpg",
        desktopImage: "/images/scene7/genalphamale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "The guy in the video says, \"School won't make you rich. Join my private Telegram group for just ₦2,000...\"",
          "\"...and I'll teach you how to make 50k a week doing nothing.\" He shows screenshots of money."
        ],
        image: "/images/scene7/genalphamale(small).jpg",
        desktopImage: "/images/scene7/genalphamale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "Are you buying in?"
        ],
        image: "/images/options-screen-genalpha-male.jpg",
        desktopImage: "/images/options-big-screen-genalpha-male.jpg"
      }
    ],
    options: [
      {
        text: "Swipe past it. There is no free money in this life. I'll watch free YouTube videos on how to learn coding instead.",
        balanceChange: 0,
        socialCapitalChange: 5,
        archetype: "stealthSaver",
        feedbackText: "The group was a scam. You just protected your cash and learned a real skill.",
        nextScene: "scene_8"
      },
      {
        text: "Send the ₦2,000. I need to get rich quick before I even finish secondary school.",
        balanceChange: -2000,
        socialCapitalChange: -10,
        archetype: "flexer",
        feedbackText: "The group is empty. You got scammed.",
        nextScene: "scene_8"
      },
      {
        text: "Save the video and keep daydreaming about buying a car.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "Time wasted on empty daydreams doesn't count.",
        nextScene: "scene_8"
      }
    ]
  },
  {
    id: "scene_8",
    title: "Episode 8: The Cinema Birthday",
    sequence: [
      {
        type: "interlude",
        text: [
          "It’s the end of the month.",
          "A popular kid in your class is throwing a birthday hangout at the cinema. Everyone is going."
        ],
        image: "/images/scene8/genalphamale(small).847c60037b.jpg",
        desktopImage: "/images/scene8/genalphamale(big).ded3d600b9.jpg"
      },
      {
        type: "narration",
        text: [
          "You got the invite. The movie ticket is ₦3,000.",
          "Plus you need to buy a gift, and people usually dress to impress."
        ],
        image: "/images/scene8/genalphamale(small).847c60037b.jpg",
        desktopImage: "/images/scene8/genalphamale(big).ded3d600b9.jpg"
      },
      {
        type: "decision",
        text: [
          "This is a major event, but it’s expensive. What's the plan?"
        ],
        image: "/images/scene8/genalphamale(small).847c60037b.jpg",
        desktopImage: "/images/scene8/genalphamale(big).ded3d600b9.jpg"
      }
    ],
    options: [
      {
        text: "Spend all your remaining money on the ticket, buy a flashy gift, and borrow a jacket to look wealthy.",
        balanceChange: -6000,
        socialCapitalChange: 20,
        archetype: "flexer",
        feedbackText: "You look cool, but your account is completely empty.",
        nextScene: "scene_9"
      },
      {
        text: "Don't go at all. Tell them \"I'm busy\" because you are too afraid of looking like you don't have enough money.",
        balanceChange: 0,
        socialCapitalChange: -25,
        archetype: "stealthSaver",
        feedbackText: "You saved money, but this was a major damage to your social life. People think you're isolating yourself.",
        nextScene: "scene_9"
      },
      {
        text: "Pay for your ticket, but instead of buying an expensive gift, make a really funny, personalized handmade card.",
        balanceChange: -3000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "The friend genuinely loves the funny card. Real friends understand.",
        nextScene: "scene_9"
      },
      
    ]
  },
  {
    id: "scene_9",
    title: "Episode 9: Broken Tech",
    sequence: [
      {
        type: "interlude",
        text: [
          "You survived the social event, but disaster strikes when you get home."
        ],
        image: "/images/scene9/genalphamale(small).jpg",
        desktopImage: "/images/scene9/genalphamale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You drop your phone, and the screen protector shatters. You peel it off, but the actual screen is cracked too.",
          "Your parents will be so angry.",
          "To fix it at the local repair shop costs ₦3,500."
        ],
        image: "/images/scene9/genalphamale(small).jpg",
        desktopImage: "/images/scene9/genalphamale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "How are you handling this?"
        ],
        image: "/images/options-screen-genalpha-male.jpg",
        desktopImage: "/images/options-big-screen-genalpha-male.jpg"
      }
    ],
    options: [
      {
        text: "Use your savings to fix it quietly. This is exactly what an emergency fund is for.",
        balanceChange: -3500,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "You just handled a crisis smoothly with your emergency fund.",
        nextScene: "scene_10"
      },
      {
        text: "Hide the phone in your room, don't tell anyone, and hope your parents somehow don't notice for a few days.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "They find out anyway, and the shouting is worse because you hid it.",
        nextScene: "scene_10"
      },
      {
        text: "Go straight to your parents. Admit you broke it, apologize, and offer to work to earn the money to pay for the repair.",
        balanceChange: 0,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "Taking responsibility builds major trust and respect with your parents.",
        nextScene: "scene_10"
      }
    ]
  },
  {
    id: "scene_10",
    title: "Episode 10: The Mirror",
    sequence: [
      {
        type: "interlude",
        text: [
          "The term is finally over.",
          "You are sitting on your bed, looking at whatever is left of your allowance. It's time to face the music."
        ],
        image: "/images/scene10/genalphamale(small).2b22fefc82.jpg",
        desktopImage: "/images/scene10/genalphamale(big).e5d329b3d1.jpg"
      },
      {
        type: "narration",
        text: [
          "You look at your account balance.",
          "You realize that managing money isn't just about what your parents give you—it's about the choices you make every single day."
        ],
        image: "/images/scene10/genalphamale(small).2b22fefc82.jpg",
        desktopImage: "/images/scene10/genalphamale(big).e5d329b3d1.jpg"
      },
      {
        type: "decision",
        text: [
          "Before we calculate your final score, what is your honest thought looking back at the month?"
        ],
        image: "/images/scene10/genalphamale(small).2b22fefc82.jpg",
        desktopImage: "/images/scene10/genalphamale(big).e5d329b3d1.jpg"
      }
    ],
    options: [
      {
        text: "\"I spent way too much time worrying and hiding. Next month, I need to face my money fears.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "avoider",
        feedbackText: "Facing your fears is the first step.",
        nextScene: "results"
      },
      {
        text: "\"I survived, but barely. Next month, I need a real system to make money, not just save it.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "hustler",
        feedbackText: "A true boss mindset shift.",
        nextScene: "results"
      },
      {
        text: "\"I looked good in front of my friends, but my pocket is crying. I need to stop impressing people.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "flexer",
        feedbackText: "Self-awareness will save your future wallet.",
        nextScene: "results"
      }
    ]
  }
];


export const genAlphaFemaleStory = [
  {
    id: "scene_1",
    title: "Episode 1: The Alert",
    sequence: [
      {
        type: "interlude",
        text: [
          "Welcome to the teenage years.",
          "Your parents just sent your monthly allowance to your student account.",
          "You have exactly ₦10,000. To you, that’s wealth.",
          "Your goal is to survive the school term, keep your Reputation high, and not go broke trying to keep up with every single TikTok trend your classmates are talking about."
        ],
        image: "/images/scene1/gen-alpha-female.jpg",
        desktopImage: "/images/scene1/gen-alpha-female(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You check your banking app. The ₦10,000 is sitting right there. It feels amazing.",
          "But immediately, your class WhatsApp group starts buzzing with girls planning what to buy for the new week."
        ],
        image: "/images/scene1/gen-alpha-female.jpg",
        desktopImage: "/images/scene1/gen-alpha-female(big).jpg"
      },
      {
        type: "decision",
        text: [
          "What’s your first move?"
        ],
        image: "/images/options-screen-genalpha-female.jpg",
        desktopImage: "/images/options-big-screen-genalpha-female.jpg"
      }
    ],
    options: [
      {
        text: "Immediately log out of the app and swear you won't touch a single Naira. You decide to be completely stingy with yourself this month.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "stealthSaver",
        feedbackText: "Starting the month with a hoarding mindset ruins your mood.",
        nextScene: "scene_2"
      },
      {
        text: "Swipe away the notification. I'll just buy what I want when I want until the money finishes. Life is for living!",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "No plan means you'll likely spend on the wrong things.",
        nextScene: "scene_2"
      },
      {
        text: "Lock in. Open your journal and split the money: some for school lunch, some for weekend data, and some hidden away for emergencies.",
        balanceChange: 0,
        socialCapitalChange: 5,
        archetype: "hustler",
        feedbackText: "Being organized makes you feel peaceful.",
        nextScene: "scene_2"
      },
      
    ]
  },
  {
    id: "scene_2",
    title: "Episode 2: Trending Aesthetics",
    sequence: [
      {
        type: "interlude",
        text: [
          "The weekend ends, and it's Monday morning at school.",
          "Before assembly, all the girls in your class are gathered around someone's desk."
        ],
        image: "/images/scene2/genalphafemale(small).jpg",
        desktopImage: "/images/scene2/genalphafemale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "One of the popular girls brought the new trending lip gloss and mini perfume set everyone has been seeing online. It costs ₦4,000.",
          "Half the girls in your friend group are placing orders to buy theirs by tomorrow."
        ],
        image: "/images/scene2/genalphafemale(small).jpg",
        desktopImage: "/images/scene2/genalphafemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "Are you placing an order?"
        ],
        image: "/images/options-screen-genalpha-female.jpg",
        desktopImage: "/images/options-big-screen-genalpha-female.jpg"
      }
    ],
    options: [
      {
        text: "Walk away from the desk quietly. You feel bad that you don't want to spend the money, so you just avoid the girls for the rest of the morning.",
        balanceChange: 0,
        socialCapitalChange: -15,
        archetype: "avoider",
        feedbackText: "You saved money, but you isolated yourself.",
        nextScene: "scene_3"
      },
      {
        text: "Place an order immediately. You can’t be the only one in the group without it. You need to fit the aesthetic.",
        balanceChange: -4000,
        socialCapitalChange: 15,
        archetype: "flexer",
        feedbackText: "You fit in perfectly, but your account is crying.",
        nextScene: "scene_3"
      },
      {
        text: "Tell them it's nice, but you already have a great lip gloss you bought last month. You compliment her and move on.",
        balanceChange: 0,
        socialCapitalChange: 10,
        archetype: "hustler",
        feedbackText: "You show confidence in what you already own. True friends don't care.",
        nextScene: "scene_3"
      },
      
    ]
  },
  {
    id: "scene_3",
    title: "Episode 3: The Tuck Shop",
    sequence: [
      {
        type: "interlude",
        text: [
          "The bell rings for break time.",
          "You are starving, and the smell of hot food from the school tuck shop is calling your name."
        ],
        image: "/images/scene3/genalphafemale(small).jpg",
        desktopImage: "/images/scene3/genalphafemale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You are at the front of the line. You have cash for lunch.",
          "A classmate taps your shoulder and says, \"Babes, do my own na! Just buy me one meat pie and a drink.\""
        ],
        image: "/images/scene3/genalphafemale(small).jpg",
        desktopImage: "/images/scene3/genalphafemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "How do you handle the pressure?"
        ],
        image: "/images/options-screen-genalpha-female.jpg",
        desktopImage: "/images/options-big-screen-genalpha-female.jpg"
      }
    ],
    options: [
      {
        text: "Panic, step out of the line entirely, and walk away to the library hungry so you don't have to face the pressure of saying no.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "People wonder why you ran away, and you are still hungry.",
        nextScene: "scene_4"
      },
      {
        text: "Buy lunch for her. You don't want her to think you are broke or stingy.",
        balanceChange: -1500,
        socialCapitalChange: 10,
        archetype: "flexer",
        feedbackText: "She praises you, but you spent tomorrow's lunch money.",
        nextScene: "scene_4"
      },
      {
        text: "Smile and say softly, \"Babes, my budget is tight today. I only have enough for myself.\" Buy only your own food.",
        balanceChange: -500,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Honest and firm. She respects it and moves on.",
        nextScene: "scene_4"
      },
      
    ]
  },
  {
    id: "scene_4",
    title: "Episode 4: The School Hustle",
    sequence: [
      {
        type: "interlude",
        text: [
          "Later that week, you realize you want to buy some things without touching your main allowance.",
          "An opportunity shows up during a free period."
        ],
        image: "/images/scene4/genalphafemale(small).jpg",
        desktopImage: "/images/scene4/genalphafemale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You are really good at making trendy beaded bracelets.",
          "A girl in the senior class sees yours and asks if you can make a custom set for her and her best friend."
        ],
        image: "/images/scene4/genalphafemale(small).jpg",
        desktopImage: "/images/scene4/genalphafemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "This is your chance to earn. What do you say?"
        ],
        image: "/images/options-screen-genalpha-female.jpg",
        desktopImage: "/images/options-big-screen-genalpha-female.jpg"
      }
    ],
    options: [
      {
        text: "Tell her you'll just make it for free because you feel too shy to ask a senior for money.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "She takes the bracelets, but doesn't respect your time or talent.",
        nextScene: "scene_5"
      },
      {
        text: "Tell her beautifully, \"I'd love to! I charge ₦1,000 for a custom set.\" A fair price for your creativity.",
        balanceChange: 1000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "She pays, and you establish yourself as a creative boss.",
        nextScene: "scene_5"
      },
      {
        text: "Try to overcharge her aggressively. Demand ₦4,000 because you know she has rich parents.",
        balanceChange: 0,
        socialCapitalChange: -20,
        archetype: "flexer",
        feedbackText: "She calls you greedy, tells her friends, and cancels the order.",
        nextScene: "scene_5"
      }
    ]
  },
  {
    id: "scene_5",
    title: "Episode 5: The Crush",
    sequence: [
      {
        type: "interlude",
        text: [
          "It's the week of the school's Inter-House Sports and Mufti Day.",
          "You want to look good, especially because your crush is going to be there."
        ],
        image: "/images/scene5/genalphafemale(small).jpg",
        desktopImage: "/images/scene5/genalphafemale(big).jpg"
      },
      {
        type: "narration",
        text: [
          "You want to look effortless but stunning.",
          "You open your wardrobe, but you feel like you've worn everything already. You have some cash left."
        ],
        image: "/images/scene5/genalphafemale(small).jpg",
        desktopImage: "/images/scene5/genalphafemale(big).jpg"
      },
      {
        type: "decision",
        text: [
          "How do you prepare your outfit?"
        ],
        image: "/images/options-screen-genalpha-female.jpg",
        desktopImage: "/images/options-big-screen-genalpha-female.jpg"
      }
    ],
    options: [
      
      {
        text: "Spend an hour styling pieces you already own. You pair an oversized shirt with some cool accessories and walk in with total confidence.",
        balanceChange: 0,
        socialCapitalChange: 15,
        archetype: "stealthSaver",
        feedbackText: "You look unique, and your confidence shines through for free.",
        nextScene: "scene_6"
      },
      {
        text: "Go online and order a brand new, expensive two-piece outfit that will take almost half your allowance. You need to look perfect.",
        balanceChange: -4000,
        socialCapitalChange: 10,
        archetype: "flexer",
        feedbackText: "You look great, but your account is crying.",
        nextScene: "scene_6"
      },
      {
        text: "Stare at your clothes, get overwhelmed, and decide not to attend the event at all because you feel you have nothing to wear.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "Missed a fun day out.",
        nextScene: "scene_6"
      }
    ]
  },
  {
    id: "scene_6",
    title: "Episode 6: The Windfall",
    sequence: [
      {
        type: "interlude",
        text: [
          "The weekend hits. It's a family gathering, and your favorite Auntie is there.",
          "As she is leaving, she hugs you and slips a folded note into your hand. A crisp ₦5,000."
        ],
        image: "/images/scene6/genalphafemale(small).bc7d1cc169.jpg",
        desktopImage: "/images/scene6/genalphafemale(big).28f82b47f0.jpg"
      },
      {
        type: "narration",
        text: [
          "You unfold the note secretly. ₦5,000! Free money.",
          "Your brain instantly starts calculating all the things you denied yourself this week."
        ],
        image: "/images/scene6/genalphafemale(small).bc7d1cc169.jpg",
        desktopImage: "/images/scene6/genalphafemale(big).28f82b47f0.jpg"
      },
      {
        type: "decision",
        text: [
          "What do you do with the blessing?"
        ],
        image: "/images/scene6/genalphafemale(small).bc7d1cc169.jpg",
        desktopImage: "/images/scene6/genalphafemale(big).28f82b47f0.jpg"
      }
    ],
    options: [
      
      {
        text: "Transfer ₦4,000 to your savings account immediately before you are tempted to touch it.",
        balanceChange: +4000,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "Cash locked away safely.",
        nextScene: "scene_7"
      },
      {
        text: "We are shopping! Add all those random cute things to your online cart and buy junk food. Easy come, easy go!",
        balanceChange: -4500,
        socialCapitalChange: 5,
        archetype: "flexer",
        feedbackText: "You enjoyed the treats, but the cash is gone.",
        nextScene: "scene_7"
      },
      {
        text: "Use ₦3,000 to buy more beads, charms, and jewelry wire from the market so you can expand your bracelet business at school.",
        balanceChange: -3000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "Investing in your small business is a golden move.",
        nextScene: "scene_7"
      }
    ]
  },
  {
    id: "scene_7",
    title: "Episode 7: The Brand Ambassador",
    sequence: [
      {
        type: "interlude",
        text: [
          "You are scrolling Instagram on Sunday evening.",
          "You see an ad from a very aesthetic fashion page looking for \"Teen Brand Ambassadors.\""
        ],
        image: "/images/scene7/genalphafemale(small).0fb0f8cabd.jpg",
        desktopImage: "/images/scene7/genalphafemale(big).d734a196a2.jpg"
      },
      {
        type: "narration",
        text: [
          "The post says, \"We want YOU to represent our brand! Get free clothes every month.\"",
          "\"Just pay a ₦2,000 registration and shipping fee to get started.\" The page has beautiful pictures."
        ],
        image: "/images/scene7/genalphafemale(small).0fb0f8cabd.jpg",
        desktopImage: "/images/scene7/genalphafemale(big).d734a196a2.jpg"
      },
      {
        type: "decision",
        text: [
          "Are you applying for it?"
        ],
        image: "/images/scene7/genalphafemale(small).0fb0f8cabd.jpg",
        desktopImage: "/images/scene7/genalphafemale(big).d734a196a2.jpg"
      }
    ],
    options: [
      {
        text: "Save the post, and keep daydreaming about being famous.",
        balanceChange: 0,
        socialCapitalChange: -5,
        archetype: "avoider",
        feedbackText: "Time wasted on empty daydreams never count.",
        nextScene: "scene_8"
      },
      {
        text: "Send the ₦2,000 immediately. You want to be an influencer and get free clothes so badly.",
        balanceChange: -2000,
        socialCapitalChange: -10,
        archetype: "flexer",
        feedbackText: "The clothes never arrive. It was a scam. You just lost money.",
        nextScene: "scene_8"
      },
      {
        text: "Scroll past it. Real brands don't ask you to pay them to work for them. You decide to spend your time practicing taking better photos of yourself instead.",
        balanceChange: 0,
        socialCapitalChange: 5,
        archetype: "stealthSaver",
        feedbackText: "The deal was a scam, and you just avoided it by focusing on your skills.",
        nextScene: "scene_8"
      },
      
    ]
  },
  {
    id: "scene_8",
    title: "Episode 8: The Bestie's Birthday",
    sequence: [
      {
        type: "interlude",
        text: [
          "It’s the end of the month.",
          "Your best friend in class is having her birthday. The friend group is planning a surprise package."
        ],
        image: "/images/scene8/genalphafemale(small).840303146c.jpg",
        desktopImage: "/images/scene8/genalphafemale(big).fba54fcd8e.jpg"
      },
      {
        type: "narration",
        text: [
          "The girls in the group say everyone needs to contribute ₦3,000 to buy her a massive cake and a gift box.",
          "You love your best friend, but this is a huge chunk of whatever money you have left."
        ],
        image: "/images/scene8/genalphafemale(small).840303146c.jpg",
        desktopImage: "/images/scene8/genalphafemale(big).fba54fcd8e.jpg"
      },
      {
        type: "decision",
        text: [
          "How do you handle the contribution?"
        ],
        image: "/images/scene8/genalphafemale(small).840303146c.jpg",
        desktopImage: "/images/scene8/genalphafemale(big).fba54fcd8e.jpg"
      }
    ],
    options: [
      {
        text: "Send the ₦3,000 immediately, even if it empties your account. You need your friend to know you contributed to the big gift.",
        balanceChange: -3000,
        socialCapitalChange: 20,
        archetype: "flexer",
        feedbackText: "She loves the big box, but you are officially broke.",
        nextScene: "scene_9"
      },
      {
        text: "Don't say anything to the group, and avoid your best friend on her birthday because you feel ashamed that you don't have the contribution money.",
        balanceChange: 0,
        socialCapitalChange: -25,
        archetype: "avoider",
        feedbackText: "Major damage to your friendship. She thinks you forgot her.",
        nextScene: "scene_9"
      },
      {
        text: "Tell the group you can't afford the big contribution, but you stay up late baking her favorite cupcakes at home and write her a deeply emotional card.",
        balanceChange: -1000,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "Your best friend cries over the personal letter. Real friends understand.",
        nextScene: "scene_9"
      },
    ]
  },
  {
    id: "scene_9",
    title: "Episode 9: The Broken Sandal",
    sequence: [
      {
        type: "interlude",
        text: [
          "You survived the birthday, but disaster strikes when you get home from school."
        ],
        image: "/images/scene9/genalphafemale(small).5e57986d18.jpg",
        desktopImage: "/images/scene9/genalphafemale(big).36e0ded12a.jpg"
      },
      {
        type: "narration",
        text: [
          "As you take off your school sandals, the strap completely snaps. It's ruined.",
          "Your parents will be so upset because they just bought them.",
          "To sew it neatly at the local cobbler costs ₦1,500."
        ],
        image: "/images/scene9/genalphafemale(small).5e57986d18.jpg",
        desktopImage: "/images/scene9/genalphafemale(big).36e0ded12a.jpg"
      },
      {
        type: "decision",
        text: [
          "What's your move?"
        ],
        image: "/images/scene9/genalphafemale(small).5e57986d18.jpg",
        desktopImage: "/images/scene9/genalphafemale(big).36e0ded12a.jpg"
      }
    ],
    options: [
      {
        text: "Use your savings to go fix it quietly and neatly. This is exactly what an emergency fund is for.",
        balanceChange: -1500,
        socialCapitalChange: 0,
        archetype: "stealthSaver",
        feedbackText: "You just handled a crisis smoothly with your emergency fund.",
        nextScene: "scene_10"
      },
      {
        text: "Push the sandal under your bed, don't tell anyone, and try to wear your old, tight shoes to school the next day.",
        balanceChange: 0,
        socialCapitalChange: -10,
        archetype: "avoider",
        feedbackText: "Your toes hurt, and your parents find out anyway.",
        nextScene: "scene_10"
      },
      {
        text: "Go straight to your parents. Admit the shoe broke, apologize, and offer to help with extra weekend chores to earn the money for the repair.",
        balanceChange: 0,
        socialCapitalChange: 15,
        archetype: "hustler",
        feedbackText: "Taking responsibility builds major trust and respect with your parents.",
        nextScene: "scene_10"
      }
    ]
  },
  {
    id: "scene_10",
    title: "Episode 10: The Mirror",
    sequence: [
      {
        type: "interlude",
        text: [
          "The term is finally over.",
          "You are sitting on your bed, looking at whatever is left of your allowance. It's time to face the music."
        ],
        image: "/images/scene10/genalphafemale(small).f4574ddda5.jpg",
        desktopImage: "/images/scene10/genalphafemale(big).63726b9e21.jpg"
      },
      {
        type: "narration",
        text: [
          "You look at your account balance.",
          "You realize that managing money isn't just about what your parents give you—it's about the choices you make every single day."
        ],
        image: "/images/scene10/genalphafemale(small).f4574ddda5.jpg",
        desktopImage: "/images/scene10/genalphafemale(big).63726b9e21.jpg"
      },
      {
        type: "decision",
        text: [
          "Before we calculate your final score, what is your honest thought looking back at the month?"
        ],
        image: "/images/scene10/genalphafemale(small).f4574ddda5.jpg",
        desktopImage: "/images/scene10/genalphafemale(big).63726b9e21.jpg"
      }
    ],
    options: [
      {
        text: "\"I spent way too much time worrying and avoiding things. Next month, I need to face my money fears head-on.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "avoider",
        feedbackText: "Facing your fears is the first step.",
        nextScene: "results"
      },
      {
        text: "\"I survived, but I want to thrive. Next month, I'm focusing on growing my little business so I have my own money.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "hustler",
        feedbackText: "A true boss mindset shift.",
        nextScene: "results"
      },
      {
        text: "\"I spent way too much trying to fit the aesthetic and impress my friends. My pocket is empty. I need to be smarter.\"",
        balanceChange: 0,
        socialCapitalChange: 0,
        archetype: "flexer",
        feedbackText: "Self-awareness will save your future wallet.",
        nextScene: "results"
      }
    ]
  }
];