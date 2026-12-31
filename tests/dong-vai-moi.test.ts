import { describe, expect, it } from "vitest";
import { noiDongVai } from "@content/noi-dong-vai.ts";
import type { Talk } from "@content/types.ts";
import { findMistakes, turnDone } from "@/lib/rules.ts";

/**
 * Yêu cầu của #93: với MỖI lượt trong cả 20 bài đóng vai mới (113 lượt),
 * thử ít nhất 3 câu đúng khác nhau (`turnDone === true`) và 1 câu lạc đề (`turnDone === false`).
 */
type TurnCases = { ok: [string, string, string]; off: string };

const CASES: Record<string, TurnCases[]> = {
  "dv-a2-1": [
    {
      ok: [
        "Good morning. I'm flying to Singapore, and here is my passport.",
        "Hello, I have a flight to London today.",
        "Here is my passport, I'm going to Tokyo.",
      ],
      off: "I usually drink warm milk before bed.",
    },
    {
      ok: [
        "Yes, I have one suitcase to check in and one small backpack.",
        "Just one large bag for luggage, please.",
        "No checked bags, only my carry on.",
      ],
      off: "My favorite sport is swimming on weekends.",
    },
    {
      ok: [
        "Could I have a window seat, please?",
        "An aisle seat would be great.",
        "I prefer a seat near the front.",
      ],
      off: "Yesterday I cooked noodles for my brother.",
    },
    {
      ok: [
        "Thank you. Which gate does my flight leave from?",
        "Could you tell me what gate I should go to?",
        "Where is the boarding gate?",
      ],
      off: "The weather is sunny and warm this morning.",
    },
    {
      ok: [
        "What time does boarding start?",
        "When do we board the plane?",
        "Could you tell me when boarding begins?",
      ],
      off: "I bought two red apples at the market.",
    },
  ],
  "dv-a2-2": [
    {
      ok: [
        "Hello. I'd like to book a table for four people tonight.",
        "Can I reserve a table for dinner?",
        "I want to make a reservation for four.",
      ],
      off: "My sister studies physics at a big college.",
    },
    {
      ok: [
        "At seven o'clock, please.",
        "Around half past seven in the evening.",
        "Can we come at eight pm?",
      ],
      off: "The yellow bus stopped near the library.",
    },
    {
      ok: [
        "We'd like a table in the garden, if possible.",
        "Inside near the window would be lovely.",
        "Somewhere quiet in the corner, please.",
      ],
      off: "He plays the guitar every Sunday afternoon.",
    },
    {
      ok: [
        "Yes, one friend is allergic to peanuts.",
        "One guest is vegetarian and avoids spicy food.",
        "No allergies at all, nothing special.",
      ],
      off: "My umbrella is under the wooden desk.",
    },
    {
      ok: [
        "My name is Linh, and my phone number is zero nine two, four one five.",
        "It's under Minh, you can call me at zero nine eight.",
        "Sure, my phone number is five five two and my name is Nam.",
      ],
      off: "Winter is very cold in the mountains.",
    },
  ],
  "dv-a2-3": [
    {
      ok: [
        "Excuse me, could you tell me how to get to the train station?",
        "I'm looking for the way to the station.",
        "Where is the main train station?",
      ],
      off: "She enjoys painting flowers in her free time.",
    },
    {
      ok: [
        "How long does it take to walk there?",
        "How far is it from here?",
        "Is it many minutes of walking?",
      ],
      off: "I drank iced coffee after breakfast today.",
    },
    {
      ok: [
        "Is it next to a big building or a park?",
        "What landmark is opposite the station?",
        "Is there anything easy to see near it?",
      ],
      off: "My cat sleeps quietly on the warm sofa.",
    },
    {
      ok: [
        "Can I take a bus there? My bag is quite heavy.",
        "Could I catch a taxi instead?",
        "Is there a tram ride to the station?",
      ],
      off: "We watched a funny film last Friday night.",
    },
    {
      ok: [
        "Thank you so much for your help. Have a nice day!",
        "Thanks a lot, that's really helpful.",
        "I really appreciate it, you're very kind!",
      ],
      off: "The kitchen window is open right now.",
    },
  ],
  "dv-a2-4": [
    {
      ok: [
        "Hi. I'd like to exchange this shirt because it's too small for me.",
        "Could I swap this for a bigger size?",
        "This shirt is a bit tight and doesn't fit well.",
      ],
      off: "Tomorrow I will visit my uncle in the countryside.",
    },
    {
      ok: [
        "Yes, I bought it yesterday and here is the receipt.",
        "Sure, I have it right here as proof.",
        "Here is my receipt from yesterday.",
      ],
      off: "The lake looks peaceful in the early morning.",
    },
    {
      ok: [
        "Could I try a large in the same blue color, please?",
        "A medium size in white would be great.",
        "Do you have a bigger size in black?",
      ],
      off: "My cousin likes playing football after class.",
    },
    {
      ok: [
        "Thank you. Where is the fitting room so I can try it on?",
        "Can I try this in the changing room?",
        "Where can I try it on?",
      ],
      off: "Fresh oranges taste sweet in the summer.",
    },
    {
      ok: [
        "This one fits much better. I'll take it, thank you!",
        "It's very comfortable, I'll take this one.",
        "The size is perfect, feels great!",
      ],
      off: "The museum opens early on Wednesdays.",
    },
  ],
  "dv-a2-5": [
    {
      ok: [
        "Good morning. I'd like to make an appointment to see the dentist.",
        "Hello, can I book a dental checkup?",
        "I need to see the dentist about my tooth.",
      ],
      off: "My neighbor bought a bright yellow bicycle.",
    },
    {
      ok: [
        "I've had a toothache for two days, especially when I drink cold water.",
        "My back tooth hurts a lot today.",
        "I'm in pain—my tooth has been sore all week.",
      ],
      off: "We planted green vegetables behind the house.",
    },
    {
      ok: [
        "Tomorrow at ten in the morning works great for me.",
        "Thursday at three in the afternoon is good for me.",
        "I can come at ten tomorrow.",
      ],
      off: "She reads history books on the quiet sofa.",
    },
    {
      ok: [
        "My name is Hoa Tran, and my phone number is zero nine eight, three two one.",
        "Sure, Minh Tran, phone zero nine one.",
        "It's Hoa, and my number is zero nine five.",
      ],
      off: "Heavy rain fell across the valley last night.",
    },
    {
      ok: [
        "Do I need to bring my ID card or arrive early?",
        "Should I carry my insurance card and documents?",
        "Is there parking, and how much will the checkup cost?",
      ],
      off: "Children love running on the sandy beach.",
    },
  ],
  "dv-a2-6": [
    {
      ok: [
        "Hi! Can I get a chicken sandwich and noodle soup to go, please?",
        "I'd like a fresh salad for takeaway.",
        "One beef burger and rice to take away, please.",
      ],
      off: "My brother learns French at a night school.",
    },
    {
      ok: [
        "Yes, an iced green tea, please.",
        "Could I get an orange juice to drink?",
        "No drink for me, just water please.",
      ],
      off: "That wooden bridge crosses a wide river.",
    },
    {
      ok: [
        "Less ice in the tea, and not too spicy for the soup, please.",
        "Could you make it with no onions and less sugar?",
        "Just normal, no chili please.",
      ],
      off: "My jacket hangs behind the bedroom door.",
    },
    {
      ok: [
        "How long will it take to be ready?",
        "About how many minutes do I need to wait?",
        "Will it take long to be ready?",
      ],
      off: "The library shelves hold thousands of magazines.",
    },
    {
      ok: [
        "I'll pay by card, please.",
        "Can I pay with cash?",
        "By credit card, or with my phone.",
      ],
      off: "The blue bird sang outside my window.",
    },
  ],
  "dv-a2-7": [
    {
      ok: [
        "Hello. My suitcase didn't arrive on the baggage belt.",
        "I cannot find my luggage—my bag is missing.",
        "My checked bag is lost and didn't come out.",
      ],
      off: "I usually walk my dog around the lake.",
    },
    {
      ok: [
        "I arrived on the flight from Bangkok, and here is my baggage tag.",
        "My flight number is VN204, here is my boarding pass.",
        "I came from Seoul and I have my ticket here.",
      ],
      off: "Chocolate cake is my favorite sweet dessert.",
    },
    {
      ok: [
        "It's a medium dark blue suitcase with a red ribbon on the handle.",
        "A large black hard case with a white sticker.",
        "It's a small silver soft bag with my name tag.",
      ],
      off: "He listens to classical piano every evening.",
    },
    {
      ok: [
        "I'm staying at the Central Park Hotel on King Street.",
        "Could you deliver it to my hotel address?",
        "Please send it to my apartment on Green Street.",
      ],
      off: "The autumn leaves turned bright gold yesterday.",
    },
    {
      ok: [
        "Could I get a reference number and a phone number to track it?",
        "How can I check the report or contact you by email?",
        "Who should I call to check my bag?",
      ],
      off: "My grandmother grows roses on her balcony.",
    },
  ],
  "dv-b1-1": [
    {
      ok: [
        "Thank you! It's very bright and clean. I'm looking for a one-bedroom apartment near my office.",
        "The flat looks great—very spacious and quiet.",
        "I really like it, it's nice and sunny.",
      ],
      off: "I missed the morning bus because of heavy rain.",
    },
    {
      ok: [
        "How much is the monthly rent, and how much is the security deposit?",
        "What does the rent cost each month?",
        "Could you tell me the price and the deposit?",
      ],
      off: "Her dog loves chasing tennis balls outdoors.",
    },
    {
      ok: [
        "Are utilities like water, electricity, and internet included in the rent?",
        "Do I have to pay extra for wifi and bills?",
        "Is water included or paid separately?",
      ],
      off: "We baked banana bread together last Sunday.",
    },
    {
      ok: [
        "Is the apartment fully furnished? Does it come with a washing machine and a fridge?",
        "Does the furniture stay, including the bed and desk?",
        "What kitchen appliances and air conditioner are here?",
      ],
      off: "The movie theater was crowded on Saturday night.",
    },
    {
      ok: [
        "I'm planning to sign a one-year lease. When could I move in?",
        "I'd like a twelve-month contract starting next month.",
        "When is the apartment available to move in?",
      ],
      off: "He swims thirty laps before work every morning.",
    },
    {
      ok: [
        "Is there motorbike parking downstairs? I really like the place and I'll let you know by tomorrow.",
        "Are pets like a small cat allowed? I will decide soon.",
        "Is there car parking? I'll message you tomorrow.",
      ],
      off: "Fresh lemons smell wonderful in warm tea.",
    },
  ],
  "dv-b1-2": [
    {
      ok: [
        "Good morning. I'd like to open a checking account to receive my salary.",
        "Hello, I want to open a current bank account.",
        "Could I open a savings account here today?",
      ],
      off: "My cousin rides his bicycle along the coast.",
    },
    {
      ok: [
        "Yes, I brought my passport and my apartment lease as proof of address.",
        "Here is my ID and a utility bill with my address.",
        "I have my passport and rental contract right here.",
      ],
      off: "The baker makes fresh croissants every dawn.",
    },
    {
      ok: [
        "Is there any monthly fee or a minimum balance I need to keep?",
        "Are there hidden fees or is the account free?",
        "What does it cost each month to keep it open?",
      ],
      off: "My nephew draws dinosaurs in his notebook.",
    },
    {
      ok: [
        "Yes, I'd like both a debit card and mobile banking, please.",
        "I definitely want the banking app for online transfers.",
        "Please include a debit card and online access.",
      ],
      off: "Purple clouds covered the hills at sunset.",
    },
    {
      ok: [
        "How long will it take for the debit card to arrive, and how do I set my PIN?",
        "When will the card be ready to pick up?",
        "How many days until the card arrives?",
      ],
      off: "She bought wool gloves for the winter trip.",
    },
    {
      ok: [
        "Everything is very clear. I'll sign here now. Thank you so much for your help!",
        "Got it, understood—thanks a lot!",
        "I really appreciate your help, signing right here.",
      ],
      off: "The soccer match ended in a quiet draw.",
    },
  ],
  "dv-b1-3": [
    {
      ok: [
        "Hello doctor. I've had a bad stomachache since last night.",
        "My stomach hurts a lot and I feel sick.",
        "I have a sharp pain in my belly today.",
      ],
      off: "Our neighborhood park has three stone fountains.",
    },
    {
      ok: [
        "It started about two hours after dinner. I ate some seafood at a small restaurant.",
        "I had street food for lunch and felt bad after that meal.",
        "Maybe it was the food I ate last night.",
      ],
      off: "The bookstore closes early on public holidays.",
    },
    {
      ok: [
        "I don't have a fever, but I feel a bit nauseous and very tired.",
        "My temperature is normal, though I feel dizzy and weak.",
        "I had mild chills and slight nausea this morning.",
      ],
      off: "He fixed his old wooden chair with glue.",
    },
    {
      ok: [
        "I'm not taking any medicine right now, and I don't have any allergies.",
        "No allergies and no pills at the moment.",
        "I don't take any medication—nothing at all.",
      ],
      off: "They drove along the snowy mountain road.",
    },
    {
      ok: [
        "What kind of food should I eat, and is there anything I should avoid?",
        "Should I follow a plain diet and skip coffee or spicy dishes?",
        "Is light soup okay to eat, and what should I drink?",
      ],
      off: "My watch stopped ticking during the concert.",
    },
    {
      ok: [
        "Thank you, doctor. If I don't feel better in two days, should I come back? And could I get a sick note for work?",
        "When should I return for a follow up if it gets worse?",
        "Could you write a sick note so I can rest from work for two days?",
      ],
      off: "Yellow butterflies landed near the garden gate.",
    },
  ],
  "dv-b1-4": [
    {
      ok: [
        "Thank you for having me. I've worked as an office assistant for three years, managing schedules and team reports.",
        "I have four years of admin experience supporting a busy office.",
        "I worked as a coordinator handling daily reports and schedules.",
      ],
      off: "I prefer drinking lemon tea on cold evenings.",
    },
    {
      ok: [
        "I enjoyed my last role, but I'm ready for a bigger environment where I can learn more and grow my skills.",
        "I'm looking for a new challenge and a career opportunity.",
        "I want to develop my skills in an international company.",
      ],
      off: "My grandmother knitted a warm scarf for winter.",
    },
    {
      ok: [
        "I write a quick priority list, handle the most urgent deadlines first, and update the team early if anything changes.",
        "I use a checklist and my calendar to organize each deadline.",
        "I prioritize urgent tasks and make a clear daily plan.",
      ],
      off: "The ferry crossed the calm bay at sunrise.",
    },
    {
      ok: [
        "I use spreadsheets, email, and shared calendars every day, and I pick up new software quickly.",
        "I'm very comfortable with Excel, Word, and Google Docs.",
        "I regularly work with slides and standard office tools.",
      ],
      off: "Fresh strawberries are cheap in early spring.",
    },
    {
      ok: [
        "I need to give two weeks' notice at my current job, so I could start at the beginning of next month.",
        "I'm available to start immediately—even next Monday.",
        "I can start right away or within one week.",
      ],
      off: "The kitten climbed onto the sunny bookshelf.",
    },
    {
      ok: [
        "Could you tell me a bit about the team I'd be working with and how training works in the first month?",
        "How many people are in the team, and who would I report to?",
        "What does a typical day look like, and what is the next step?",
      ],
      off: "That tall oak tree shades the quiet courtyard.",
    },
  ],
  "dv-b1-5": [
    {
      ok: [
        "Good afternoon. I'd like to report a lost wallet.",
        "Hello, my purse went missing and I need to file a report.",
        "I think my wallet was lost or stolen today.",
      ],
      off: "We enjoyed listening to jazz music last weekend.",
    },
    {
      ok: [
        "I last used it around eleven o'clock near the central market, before getting on bus twelve.",
        "I had it at a cafe near the train station about an hour ago.",
        "Probably on the street after lunch this morning.",
      ],
      off: "She painted her bedroom walls light green.",
    },
    {
      ok: [
        "It's a small brown leather wallet with a silver zipper.",
        "It's a plain black fold wallet, slightly worn.",
        "A small red zip wallet made of leather.",
      ],
      off: "My cousin teaches piano to young kids.",
    },
    {
      ok: [
        "My national ID card, two bank cards, and about thirty dollars in cash.",
        "My driver's license, a student ID, and some money.",
        "Two bank cards and a little cash—around twenty dollars.",
      ],
      off: "The summer sky looks clear after the storm.",
    },
    {
      ok: [
        "Yes, I already froze both cards through my banking app.",
        "I called my bank and blocked the cards right away.",
        "Not yet, I will call the bank right now to cancel them.",
      ],
      off: "Warm soup tastes wonderful after a long hike.",
    },
    {
      ok: [
        "My phone number is zero nine one, six five zero. Could I also get a copy of the report to replace my ID?",
        "Here is my email and contact number—can I get a paper copy of the report?",
        "I need the official document to replace my ID; my phone is zero nine three.",
      ],
      off: "Several ducks swam slowly across the pond.",
    },
  ],
  "dv-b1-6": [
    {
      ok: [
        "Hi. My home Wi-Fi has been down since nine o'clock this morning.",
        "Hello, our internet stopped working and we have no connection.",
        "The wifi dropped earlier and we're completely offline.",
      ],
      off: "My sister baked blueberry muffins for breakfast.",
    },
    {
      ok: [
        "The power light is green, but the internet light is flashing red.",
        "The router has an orange light blinking nonstop.",
        "All the lights are green except the main one, which is off.",
      ],
      off: "We walked along the sandy river bank.",
    },
    {
      ok: [
        "Yes, I already unplugged it and restarted it twice, but it's still not connecting.",
        "I turned off the router and tried a reset already.",
        "I restarted it twice and nothing changed.",
      ],
      off: "He collects vintage stamps from many countries.",
    },
    {
      ok: [
        "My name is Nam Le, and my address is 45 Oak Street, apartment 3B.",
        "I live at number 18 Pine Road, building A.",
        "My name is Minh and the street address is 22 River Street.",
      ],
      off: "The sunflowers bloomed brightly in July.",
    },
    {
      ok: [
        "Tomorrow morning would be much better, since I work from home.",
        "I'm free tomorrow afternoon between two and five.",
        "Anytime today or earlier tomorrow works—I'm available.",
      ],
      off: "My uncle plays chess every Tuesday evening.",
    },
    {
      ok: [
        "Will there be any fee for the visit, and will the technician call before arriving?",
        "Is the repair free, or is there a service charge?",
        "Could you send a text message to confirm before they arrive?",
      ],
      off: "Fresh mint leaves smell crisp in cold water.",
    },
  ],
  "dv-b1-7": [
    {
      ok: [
        "That sounds lovely! Thank you so much for inviting me.",
        "How kind of you—that sounds like great fun!",
        "Thanks for the invite, I'd love to come!",
      ],
      off: "The train left the platform right on schedule.",
    },
    {
      ok: [
        "I'm really sorry, I'm afraid I can't make it this Saturday.",
        "Unfortunately I won't be able to come because I have plans.",
        "I'm so sorry, I'm busy and cannot come that night.",
      ],
      off: "Yellow tulips look bright in glass vases.",
    },
    {
      ok: [
        "Not work—it's my mother's birthday, and I promised my family I'd visit them.",
        "My parents are in town, so we already planned a family dinner.",
        "My sister is having a small birthday meal and I promised to go.",
      ],
      off: "The bakery on the corner sells fresh bread.",
    },
    {
      ok: [
        "Thank you, that's very sweet of you! Who else from the office is coming?",
        "Thanks, I'll definitely tell her! Is everyone coming?",
        "That's very kind—I hope you have a great group. Who is coming?",
      ],
      off: "I read two chapters before falling asleep.",
    },
    {
      ok: [
        "I'll miss you all too. Could we catch up over lunch or coffee next week instead?",
        "Let's meet for dinner next week—my treat to make it up to you!",
        "Are you free for coffee next week?",
      ],
      off: "He wore a thick coat against the mountain wind.",
    },
    {
      ok: [
        "Wednesday after work sounds perfect! Have a wonderful time on Saturday!",
        "Deal, Wednesday works great—see you then and have fun!",
        "Sounds great! Enjoy the dinner party!",
      ],
      off: "The wooden clock struck twelve at noon.",
    },
  ],
  "dv-b2-1": [
    {
      ok: [
        "We're on track with the research, and I've finished the first draft of the budget section.",
        "Good progress so far: the data is ready and most parts are completed.",
        "Almost done with my part—the first draft is ready.",
      ],
      off: "I planted lavender along the sunny garden path.",
    },
    {
      ok: [
        "My main concern is that we're still waiting for the pricing figures from finance, which could delay the slides.",
        "There is a small risk of falling behind because the schedule is tight.",
        "One bottleneck is missing data, which might cause a delay.",
      ],
      off: "My neighbor adopted a playful orange kitten.",
    },
    {
      ok: [
        "I can finalize the written proposal while Tom prepares the slide layout, so we work in parallel.",
        "Why don't we split it: I'll take care of the writing and you handle the review?",
        "I can handle the slides while the others divide the design work.",
      ],
      off: "Warm sunshine dried the wet cobblestones quickly.",
    },
    {
      ok: [
        "Tuesday afternoon is realistic, provided that finance sends the numbers by Tuesday morning.",
        "I can manage by Tuesday as long as we get the figures early.",
        "It's tight, but feasible if I receive the data by Wednesday morning.",
      ],
      off: "She enjoys cycling beside the quiet canal.",
    },
    {
      ok: [
        "Yes, let's have a quick fifteen-minute check-in on Wednesday morning to review everything together.",
        "A brief sync on Wednesday would help us review the final draft.",
        "Let's meet for ten minutes on Wednesday morning.",
      ],
      off: "The mountain trail was covered in soft mist.",
    },
    {
      ok: [
        "Sure: I'll finish the written draft by Tuesday afternoon and share it ahead of Wednesday's check-in.",
        "To summarize, I'll send the slides on Tuesday and update everyone.",
        "First I'll follow up on the draft and share it today.",
      ],
      off: "Fresh peaches taste sweet in late summer.",
    },
  ],
  "dv-b2-2": [
    {
      ok: [
        "Thanks for making time. First, I really liked how clearly you structured yesterday's client report.",
        "I wanted to share some quick feedback—your presentation had a very strong opening.",
        "I really appreciate your clear work on the report; can we chat briefly?",
      ],
      off: "The ferry leaves the harbor every half hour.",
    },
    {
      ok: [
        "I noticed a few numbers in the summary didn't match the table, and we only received it ten minutes before the meeting.",
        "I spotted a couple of errors in the figures and it arrived quite late.",
        "There were some unchecked numbers and a small typo.",
      ],
      off: "He learned to swim during summer vacation.",
    },
    {
      ok: [
        "The client looked a bit confused, so we had to pause and double-check the figures during the call.",
        "It took extra time to check and slightly hurt the client's trust.",
        "We felt rushed and it made the impact harder to follow.",
      ],
      off: "Bright lanterns decorated the narrow old street.",
    },
    {
      ok: [
        "I completely understand—this week has been heavy. What made it hardest to finish earlier?",
        "It happens when the workload is tough. How can I help support you?",
        "I know you've been overwhelmed and busy—what got in the way?",
      ],
      off: "She plays badminton every Thursday evening.",
    },
    {
      ok: [
        "How about we set a quick checklist and share a draft the afternoon before, so I can help double-check the figures?",
        "We could review it together the day before so neither of us rushes.",
        "Flag it earlier and let's pair up to check the draft.",
      ],
      off: "The bakery runs out of rye loaves by noon.",
    },
    {
      ok: [
        "Of course—we're on the same team, and I'm always happy to review a draft before a big call.",
        "You're welcome! Glad we talked—always happy to support you anytime.",
        "I appreciate how open you were; we'll nail it together next time.",
      ],
      off: "Cool breezes blew through the open balcony.",
    },
  ],
  "dv-b2-3": [
    {
      ok: [
        "I know the launch is important, but I'm afraid I won't be able to make two-thirty today.",
        "I'm really sorry, I have a schedule conflict and can't make that slot.",
        "I'm already booked and unavailable at two-thirty, unfortunately.",
      ],
      off: "We grilled fresh corn in the backyard yesterday.",
    },
    {
      ok: [
        "I have a firm client deadline at three o'clock, and I need the next hour to finalize the files.",
        "I promised to submit an urgent report for a client by three.",
        "I have to finish a client delivery before three.",
      ],
      off: "My cousin adopted a friendly golden puppy.",
    },
    {
      ok: [
        "I'm completely free after four-thirty today, or anytime tomorrow morning before eleven.",
        "Could we move it to four today or ten tomorrow morning?",
        "I have an open slot later today or at nine tomorrow.",
      ],
      off: "Heavy snow delayed the mountain train last winter.",
    },
    {
      ok: [
        "If you need to go ahead today, I can send you my key notes in five minutes so you have my input.",
        "I can email a short written summary ahead of the call.",
        "I'll message my thoughts in advance if you still meet.",
      ],
      off: "She arranged fresh lilies on the dining table.",
    },
    {
      ok: [
        "Great! What are the main agenda points you'd like me to prepare for tomorrow morning?",
        "Which priority topics should I focus on and bring?",
        "What do we need to cover first so I can prepare?",
      ],
      off: "The lighthouse shines brightly over dark waves.",
    },
    {
      ok: [
        "Thanks for being so flexible. I'll review the timeline and budget tonight and see you at nine-thirty.",
        "I appreciate it—I'll confirm the calendar invite and come prepared.",
        "Thank you! I'll be ready tomorrow morning.",
      ],
      off: "He folded paper cranes during the long flight.",
    },
  ],
  "dv-b2-4": [
    {
      ok: [
        "Good afternoon. I'm calling about order 4821—it arrived five days late and you sent the wrong chair model.",
        "Hello, my delivery was delayed and the package had a different item inside.",
        "My order arrived late and the chair is completely wrong.",
      ],
      off: "I enjoy reading mystery novels on rainy days.",
    },
    {
      ok: [
        "I ordered the black ergonomic model, but I received a basic grey chair, and the delay disrupted my whole week.",
        "It's the wrong color and model—not what I expected, causing real inconvenience for work.",
        "I ordered black, yet I received a grey model instead.",
      ],
      off: "Our school orchestra practiced in the hall.",
    },
    {
      ok: [
        "Thank you, but a voucher doesn't solve the problem—I can't use this model for long hours at my desk.",
        "I'd rather not keep it; a voucher isn't suitable for me.",
        "No thank you, I must decline—I really need the right chair.",
      ],
      off: "The autumn breeze shook apples from the tree.",
    },
    {
      ok: [
        "I'd like either an express replacement of the exact model I ordered, or a full refund.",
        "Please send the right model by express, or give me my money back.",
        "Could you replace it right away or issue a full refund?",
      ],
      off: "They hiked along the rocky ridge until dusk.",
    },
    {
      ok: [
        "Just to be sure, will the return pickup be completely free, and when will the courier collect it?",
        "Will there be any return shipping fee, or do you send a prepaid label?",
        "Is pickup free of charge, and when will someone collect the chair?",
      ],
      off: "My grandfather repairs antique pocket watches.",
    },
    {
      ok: [
        "That sounds fair. Could you send me an email confirming the express delivery and free return pickup?",
        "Please put that confirmation in writing with the tracking details.",
        "Could you email me written confirmation of all those details?",
      ],
      off: "Cold lemonade tastes refreshing after tennis.",
    },
  ],
  "dv-b2-5": [
    {
      ok: [
        "Last year, a teammate fell ill a week before launch, so I reorganized our schedule and we still delivered on time.",
        "We faced a tight client deadline on a major project, so I stepped in and managed the result.",
        "A key challenge was coordinating a remote team; we solved it and hit our target.",
      ],
      off: "My bicycle tires need more air before Sunday.",
    },
    {
      ok: [
        "I listened to their concern first, then we compared both ideas against customer data and agreed on a combined solution.",
        "I stayed calm, heard their perspective, and we found a fair compromise.",
        "We discussed both options, tested a small sample, and reached middle ground.",
      ],
      off: "Fresh basil grows quickly on a sunny windowsill.",
    },
    {
      ok: [
        "Early in my career I tried to fix a delay alone; since then, I flag risks early and ask for feedback sooner.",
        "One mistake taught me a big lesson—now I use a checklist and double check everything.",
        "I learned to communicate earlier, and my accuracy has improved a lot.",
      ],
      off: "The wooden sailboat glided across calm water.",
    },
    {
      ok: [
        "Over the next two years, I'd like to master this product area and gradually take on leading smaller client projects.",
        "I want to grow into a senior role, mentor new teammates, and take more responsibility.",
        "I hope to develop deeper skills and contribute real impact on key projects.",
      ],
      off: "She bought fresh peonies from the street stall.",
    },
    {
      ok: [
        "Based on my experience and the market, I'm looking at a range around two thousand dollars, though I'm open to discussing the full package.",
        "I'm flexible depending on the overall benefits package, somewhere between eighteen hundred and twenty-two hundred.",
        "I expect a fair market salary, and I'm open to talking through the details.",
      ],
      off: "The dark clouds cleared right before noon.",
    },
    {
      ok: [
        "Yes—if I join the team, what would success look like in the first ninety days?",
        "What are the main priorities and goals you expect in the first three months?",
        "How will you measure my progress during the first month?",
      ],
      off: "Our neighborhood bakery opens at six sharp.",
    },
  ],
  "dv-b2-6": [
    {
      ok: [
        "Hi! Yes, I really enjoy living here and I'd love to renew the lease.",
        "I'm very happy here and definitely want to stay another year.",
        "I'd like to extend my lease and continue living in the apartment.",
      ],
      off: "He painted a small watercolor of the harbor.",
    },
    {
      ok: [
        "I understand costs have risen, though twelve percent is quite steep compared to similar apartments in this area.",
        "Twelve percent is a bit too much for my budget—it's higher than market rates.",
        "That increase is quite high compared to neighbors nearby.",
      ],
      off: "The concert hall had remarkable wooden acoustics.",
    },
    {
      ok: [
        "True, though as you know, I've always paid on time and taken very good care of the apartment.",
        "I've been a reliable, quiet tenant—never late and zero trouble.",
        "I've kept the place clean and well maintained all year.",
      ],
      off: "Strawberries taste delicious with cold yogurt.",
    },
    {
      ok: [
        "Would you consider a five percent increase instead, especially if I commit to an eighteen-month or two-year lease?",
        "Could we meet halfway at around five or six percent for a longer lease?",
        "What if we compromise and keep the rent closer to the same for two years?",
      ],
      off: "The evening ferry carried commuters back home.",
    },
    {
      ok: [
        "One small thing: the bedroom air conditioner has been leaking slightly. Could we have it repaired before the new lease starts?",
        "Could we fix the leaking kitchen tap as part of routine maintenance?",
        "The AC needs a quick repair before we sign the new contract.",
      ],
      off: "She learned origami from a library book.",
    },
    {
      ok: [
        "Friday works perfectly. I'll review it over the weekend and sign it right away. Thank you for being so reasonable!",
        "Sounds great—please send the contract on Friday and I'll sign it. Thanks!",
        "I really appreciate it; Friday is ideal.",
      ],
      off: "Wild geese flew south across the misty lake.",
    },
  ],
};

describe("20 bài đóng vai mới (#93)", () => {
  it("có đủ 20 bài đúng phân bổ 7 A2, 7 B1, 6 B2 và mỗi bài có 5–7 lượt thoại", () => {
    expect(noiDongVai).toHaveLength(20);
    expect(noiDongVai.filter((l) => l.level === "A2")).toHaveLength(7);
    expect(noiDongVai.filter((l) => l.level === "B1")).toHaveLength(7);
    expect(noiDongVai.filter((l) => l.level === "B2")).toHaveLength(6);

    for (const lesson of noiDongVai) {
      const talk = lesson.items.find((i): i is Talk => i.kind === "talk");
      expect(talk, lesson.id).toBeDefined();
      expect(talk!.turns.length, `${lesson.id} turns`).toBeGreaterThanOrEqual(5);
      expect(talk!.turns.length, `${lesson.id} turns`).toBeLessThanOrEqual(7);
      expect(talk!.goals, lesson.id).toHaveLength(talk!.turns.length);
      expect(CASES[lesson.id], `thiếu test case cho ${lesson.id}`).toHaveLength(talk!.turns.length);
    }
  });

  it("lời đáp và lời chào cuối của nhân vật không nhắc tên riêng trong câu mẫu của người học", () => {
    const sampleNames = ["Linh", "Hoa", "Nam", "Minh", "Tran", "Le"];
    for (const lesson of noiDongVai) {
      const talk = lesson.items.find((i): i is Talk => i.kind === "talk")!;
      const partnerLines = [...talk.turns.map((t) => t.say), talk.bye];
      for (const line of partnerLines) {
        for (const name of sampleNames) {
          const re = new RegExp(`\\b${name}\\b`, "i");
          expect(re.test(line), `${lesson.id} không được gọi tên "${name}" trong "${line}"`).toBe(false);
        }
      }
    }
  });

  for (const lesson of noiDongVai) {
    const talk = lesson.items.find((i): i is Talk => i.kind === "talk")!;
    const turnCases = CASES[lesson.id];

    it(`${lesson.id} (${lesson.level} — ${lesson.title}): mọi lượt nhận >=3 câu đúng khác nhau và từ chối câu lạc đề`, () => {
      talk.turns.forEach((t, step) => {
        const tc = turnCases[step];
        // Câu mẫu gốc phải đạt và sạch lỗi ngữ pháp
        expect(turnDone(talk, step, t.sample), `${lesson.id} lượt ${step + 1} sample`).toBe(true);
        expect(findMistakes(t.sample, true), `${lesson.id} lượt ${step + 1} mistakes`).toEqual([]);

        // 3 cách nói đúng khác nhau đều phải được nhận
        expect(new Set(tc.ok).size, `${lesson.id} lượt ${step + 1} trùng câu thử`).toBe(3);
        for (const good of tc.ok) {
          expect(turnDone(talk, step, good), `${lesson.id} lượt ${step + 1} phải nhận: "${good}"`).toBe(true);
        }

        // Câu lạc đề riêng + câu lạc đề thông dụng phải bị từ chối
        expect(turnDone(talk, step, tc.off), `${lesson.id} lượt ${step + 1} KHÔNG được nhận lạc đề: "${tc.off}"`).toBe(false);
        for (const genericOff of [
          "I like bananas and warm sunshine.",
          "My cat is sleeping on the sofa right now.",
        ]) {
          expect(turnDone(talk, step, genericOff), `${lesson.id} lượt ${step + 1} KHÔNG được nhận câu lạc đề chung: "${genericOff}"`).toBe(false);
        }
      });
    });
  }
});
