"use strict";
// All content is reference-only. Daily selections repeat every 31 UTC days;
// study themes repeat annually. No storage, API, analytics or account required.
(() => {
const daily = [
  [
    "JAS.1.5",
    "James 1:5",
    "What decision needs wisdom today?"
  ],
  [
    "PRO.3.5-6",
    "Proverbs 3:5–6",
    "What would trusting God look like in one decision?"
  ],
  [
    "PSA.23.1",
    "Psalm 23:1",
    "Where do you need reassurance?"
  ],
  [
    "MAT.5.9",
    "Matthew 5:9",
    "Where could you help make peace?"
  ],
  [
    "ROM.12.12",
    "Romans 12:12",
    "What helps you persevere in prayer?"
  ],
  [
    "1TH.5.16-18",
    "1 Thessalonians 5:16–18",
    "Name one thing you are grateful for."
  ],
  [
    "PHP.4.6-7",
    "Philippians 4:6–7",
    "What concern can you bring to prayer?"
  ],
  [
    "GAL.6.2",
    "Galatians 6:2",
    "Whose burden could you help carry?"
  ],
  [
    "HEB.10.24-25",
    "Hebrews 10:24–25",
    "How can you encourage someone this week?"
  ],
  [
    "JHN.13.34-35",
    "John 13:34–35",
    "What is one practical act of love?"
  ],
  [
    "MIC.6.8",
    "Micah 6:8",
    "What does humility look like today?"
  ],
  [
    "PSA.46.10",
    "Psalm 46:10",
    "When can you make space for stillness?"
  ],
  [
    "COL.3.12-13",
    "Colossians 3:12–13",
    "Where could you practice patience or forgiveness?"
  ],
  [
    "ISA.40.31",
    "Isaiah 40:31",
    "What are you waiting for with hope?"
  ],
  [
    "1CO.13.4-7",
    "1 Corinthians 13:4–7",
    "Which quality of love needs practice?"
  ],
  [
    "MAT.6.9-13",
    "Matthew 6:9–13",
    "What stands out in this model of prayer?"
  ],
  [
    "PSA.119.105",
    "Psalm 119:105",
    "What next step could Scripture illuminate?"
  ],
  [
    "2TI.3.16-17",
    "2 Timothy 3:16–17",
    "How does the passage connect learning with action?"
  ],
  [
    "LUK.6.31",
    "Luke 6:31",
    "How would you want to be treated in this situation?"
  ],
  [
    "ROM.15.13",
    "Romans 15:13",
    "What gives you hope?"
  ],
  [
    "EPH.4.2-3",
    "Ephesians 4:2–3",
    "How can you preserve unity through patience?"
  ],
  [
    "JAS.1.19",
    "James 1:19",
    "Where can you listen before speaking?"
  ],
  [
    "1PE.4.10",
    "1 Peter 4:10",
    "Which gift can you use to serve someone?"
  ],
  [
    "MAT.11.28-30",
    "Matthew 11:28–30",
    "What would rest mean to you today?"
  ],
  [
    "PSA.34.18",
    "Psalm 34:18",
    "How can you support someone who is hurting?"
  ],
  [
    "JHN.15.5",
    "John 15:5",
    "What helps you stay connected to Christ?"
  ],
  [
    "GAL.5.22-23",
    "Galatians 5:22–23",
    "Which fruit of the Spirit would you like to cultivate?"
  ],
  [
    "MAT.25.35-40",
    "Matthew 25:35–40",
    "What practical need could you meet?"
  ],
  [
    "ROM.8.38-39",
    "Romans 8:38–39",
    "What encouragement do you find in the passage?"
  ],
  [
    "COL.3.23",
    "Colossians 3:23",
    "How could you approach your work with care?"
  ],
  [
    "PSA.133.1",
    "Psalm 133:1",
    "What helps your community live in unity?"
  ]
];
const months = [
  [
    "Wisdom & discernment",
    [
      "JAS.1",
      "James 1"
    ],
    [
      "PRO.3",
      "Proverbs 3"
    ],
    [
      "PRO.4",
      "Proverbs 4"
    ],
    [
      "MAT.7",
      "Matthew 7"
    ]
  ],
  [
    "Love in action",
    [
      "1CO.13",
      "1 Corinthians 13"
    ],
    [
      "JHN.13",
      "John 13"
    ],
    [
      "LUK.10",
      "Luke 10"
    ],
    [
      "1JN.4",
      "1 John 4"
    ]
  ],
  [
    "Prayer & trust",
    [
      "MAT.6",
      "Matthew 6"
    ],
    [
      "PSA.23",
      "Psalm 23"
    ],
    [
      "PHP.4",
      "Philippians 4"
    ],
    [
      "LUK.11",
      "Luke 11"
    ]
  ],
  [
    "Hope & renewal",
    [
      "JHN.20",
      "John 20"
    ],
    [
      "ROM.8",
      "Romans 8"
    ],
    [
      "1PE.1",
      "1 Peter 1"
    ],
    [
      "ISA.40",
      "Isaiah 40"
    ]
  ],
  [
    "Service & generosity",
    [
      "MAT.25",
      "Matthew 25"
    ],
    [
      "GAL.6",
      "Galatians 6"
    ],
    [
      "2CO.9",
      "2 Corinthians 9"
    ],
    [
      "1PE.4",
      "1 Peter 4"
    ]
  ],
  [
    "Community & fellowship",
    [
      "ACT.2",
      "Acts 2"
    ],
    [
      "HEB.10",
      "Hebrews 10"
    ],
    [
      "EPH.4",
      "Ephesians 4"
    ],
    [
      "ROM.12",
      "Romans 12"
    ]
  ],
  [
    "Patience & perseverance",
    [
      "JAS.5",
      "James 5"
    ],
    [
      "ROM.5",
      "Romans 5"
    ],
    [
      "HEB.12",
      "Hebrews 12"
    ],
    [
      "PSA.27",
      "Psalm 27"
    ]
  ],
  [
    "Humility & listening",
    [
      "PHP.2",
      "Philippians 2"
    ],
    [
      "JAS.1",
      "James 1"
    ],
    [
      "MIC.6",
      "Micah 6"
    ],
    [
      "PRO.18",
      "Proverbs 18"
    ]
  ],
  [
    "Learning & reflection",
    [
      "PSA.119",
      "Psalm 119"
    ],
    [
      "2TI.3",
      "2 Timothy 3"
    ],
    [
      "LUK.8",
      "Luke 8"
    ],
    [
      "ACT.17",
      "Acts 17"
    ]
  ],
  [
    "Peace & reconciliation",
    [
      "MAT.5",
      "Matthew 5"
    ],
    [
      "MAT.18",
      "Matthew 18"
    ],
    [
      "COL.3",
      "Colossians 3"
    ],
    [
      "ROM.12",
      "Romans 12"
    ]
  ],
  [
    "Gratitude & stewardship",
    [
      "PSA.100",
      "Psalm 100"
    ],
    [
      "1TH.5",
      "1 Thessalonians 5"
    ],
    [
      "LUK.17",
      "Luke 17"
    ],
    [
      "1TI.6",
      "1 Timothy 6"
    ]
  ],
  [
    "Faith, hope & the birth of Christ",
    [
      "ISA.9",
      "Isaiah 9"
    ],
    [
      "LUK.1",
      "Luke 1"
    ],
    [
      "LUK.2",
      "Luke 2"
    ],
    [
      "JHN.1",
      "John 1"
    ]
  ]
];
const $ = id => document.getElementById(id);
const bibleUrl = ref => "https://www.bible.com/bible/206/" + ref + ".WEBUS";
const dayMs = 86400000;
function selections(date) {
  const day = Math.floor(date.getTime() / dayMs);
  return { verse: daily[((day % daily.length) + daily.length) % daily.length],
    study: months[date.getUTCMonth()], date };
}
function render() {
  const {verse, study, date} = selections(new Date());
  $("verse-date").textContent = "Daily reading · " + date.toISOString().slice(0,10) + " UTC";
  $("verse-ref").textContent = verse[1];
  $("verse-question").textContent = verse[2];
  $("verse-link").href = bibleUrl(verse[0]);
  $("study-date").textContent = "Monthly study · " + new Intl.DateTimeFormat("en",{month:"long",year:"numeric",timeZone:"UTC"}).format(date);
  $("study-title").textContent = study[0];
  const list = $("study-list");
  list.replaceChildren();
  study.slice(1).forEach(([ref,label],i) => {
    const item = document.createElement("li");
    const week = document.createElement("span");
    const a = document.createElement("a");
    week.textContent = "Week " + (i+1);
    a.textContent = label;
    a.href = bibleUrl(ref);
    item.append(week,a);
    list.append(item);
  });
}
function makeInvite() {
  const {study,date} = selections(new Date());
  const input = $("gathering-time");
  const time = input.value ? new Date(input.value) : null;
  if (input.validity.badInput || (time && !Number.isFinite(time.getTime()))) {
    $("invite-status").textContent = "Choose a valid date and time or clear it.";
    $("invitation").value = "";
    $("copy-invite").disabled = true;
    return;
  }
  const lines = ["Faith & Frens — prayer and Scripture study",
    "Study: " + study[0] + " (" + date.toISOString().slice(0,7) + " UTC)",
    ...(time ? ["Gathering: " + time.toISOString().replace("T"," ").slice(0,16) + " UTC"] : ["Gathering time: agree together"]),
    ...study.slice(1).map(([ref,label],i) => "Week " + (i+1) + ": " + label + " — " + bibleUrl(ref)),
    "Bring an observation, a question or something you would like to pray about. Only share personal prayer requests with consent.",
    "Choose a meeting place together. YouVersion Prayer: https://www.bible.com/prayer"];
  $("invitation").value = lines.join("\n");
  $("copy-invite").disabled = false;
  $("invite-status").textContent = "Invitation ready. Nothing has been sent.";
}
$("make-invite").addEventListener("click",makeInvite);
$("gathering-time").addEventListener("input",() => {
  $("invitation").value = "";
  $("copy-invite").disabled = true;
  $("invite-status").textContent = "Prepare an updated invitation.";
});
$("copy-invite").addEventListener("click",async () => {
  // Rebuild on explicit copy so a date boundary cannot leave the old study in the invitation.
  makeInvite();
  if ($("copy-invite").disabled) return;
  try {
    await navigator.clipboard.writeText($("invitation").value);
    $("invite-status").textContent = "Copied. Share only with the people you choose.";
  } catch {
    $("invitation").focus();
    $("invitation").select();
    $("invite-status").textContent = "Invitation selected. Use your device's copy command.";
  }
});
render();
$("make-invite").disabled = false;
// Refresh reading after returning to the page; no background requests.
document.addEventListener("visibilitychange",() => {if (!document.hidden) render();});
let renderedDate = new Date().toISOString().slice(0,10);
setInterval(() => {
  const today = new Date().toISOString().slice(0,10);
  if (today !== renderedDate) {
    renderedDate = today;
    render();
    $("copy-invite").disabled = true;
    $("invitation").value = "";
    $("invite-status").textContent = "";
  }
},60000);
})();
