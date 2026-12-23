const study = {
  "names": [
    "Star chart",
    "Concentrated food rations",
    "Solar-powered FM radio",
    "Nylon rope",
    "First-aid kit",
    "Parachute fabric"
  ],
  "ties": [
    2,
    1,
    0,
    4,
    3,
    5
  ],
  "ranks": {
    "H": [
      2,
      4,
      3,
      0,
      1,
      5
    ],
    "A": [
      1,
      0,
      3,
      2,
      4,
      5
    ],
    "B": [
      2,
      1,
      0,
      5,
      4,
      3
    ]
  },
  "facts": [
    {
      "id": "M6-1-1",
      "item": 0,
      "role": "A",
      "type": "Benefit",
      "text": "The map helps you choose a route at unmarked forks.",
      "factors": [
        "Equipment function",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-1-2",
      "item": 0,
      "role": "H",
      "type": "Other information",
      "text": "The map key shows terrain in gray and routes in black.",
      "factors": [
        "Sunlight and terrain",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-1-3",
      "item": 0,
      "role": "A",
      "type": "Benefit",
      "text": "The star markings on the map help you get back on course after a wrong turn.",
      "factors": [
        "Equipment function",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-1-4",
      "item": 0,
      "role": "B",
      "type": "Benefit",
      "text": "The exits marked on the map help you follow directions from base and find a shorter route.",
      "factors": [
        "Contact with base",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-1-5",
      "item": 0,
      "role": "H",
      "type": "Benefit",
      "text": "Even if you detour around a crater, the map helps you find your way to base.",
      "factors": [
        "Equipment function",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-1-6",
      "item": 0,
      "role": "B",
      "type": "Benefit",
      "text": "Giving base the map reference lets them direct you to a shorter route, saving travel time.",
      "factors": [
        "Contact with base",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-2-1",
      "item": 1,
      "role": "A",
      "type": "Benefit",
      "text": "There is enough food to reach base even if detours around steep terrain make the trip longer.",
      "factors": [
        "Sunlight and terrain",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-2-2",
      "item": 1,
      "role": "B",
      "type": "Benefit",
      "text": "These rations weigh less than ordinary food, so carrying them slows you down less.",
      "factors": [
        "Load and ease of carrying",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-2-3",
      "item": 1,
      "role": "A",
      "type": "Benefit",
      "text": "The rations need no cooking, so meals take less time along the route recommended by base.",
      "factors": [
        "Contact with base",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-2-4",
      "item": 1,
      "role": "H",
      "type": "Benefit",
      "text": "Each meal is individually packed, so you can eat and set off promptly at the rest stops recommended by base.",
      "factors": [
        "Contact with base",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-2-5",
      "item": 1,
      "role": "H",
      "type": "Limitation",
      "text": "Carrying extra food adds weight and increases travel time.",
      "factors": [
        "Load and ease of carrying",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-2-6",
      "item": 1,
      "role": "B",
      "type": "Benefit",
      "text": "Base cannot deliver food en route, even if you reach them by radio. You will need the rations you bring.",
      "factors": [
        "Contact with base",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-3-1",
      "item": 2,
      "role": "H",
      "type": "Benefit",
      "text": "The radio works when it receives enough sunlight to charge.",
      "factors": [
        "Sunlight and terrain",
        "Equipment function"
      ]
    },
    {
      "id": "M6-3-2",
      "item": 2,
      "role": "A",
      "type": "Limitation",
      "text": "High terrain, such as a crater wall, can completely block route instructions from base.",
      "factors": [
        "Sunlight and terrain",
        "Contact with base"
      ]
    },
    {
      "id": "M6-3-3",
      "item": 2,
      "role": "B",
      "type": "Benefit",
      "text": "The transmitter works, so you can send a voice message to base.",
      "factors": [
        "Equipment function",
        "Contact with base"
      ]
    },
    {
      "id": "M6-3-4",
      "item": 2,
      "role": "H",
      "type": "Benefit",
      "text": "The receiver works, so you can hear route instructions from base.",
      "factors": [
        "Equipment function",
        "Contact with base"
      ]
    },
    {
      "id": "M6-3-5",
      "item": 2,
      "role": "A",
      "type": "Limitation",
      "text": "A rocky ridge can block your signal and prevent you from reporting your location to base.",
      "factors": [
        "Sunlight and terrain",
        "Contact with base"
      ]
    },
    {
      "id": "M6-3-6",
      "item": 2,
      "role": "B",
      "type": "Benefit",
      "text": "Recharging the battery in sunlight lets you use the radio again.",
      "factors": [
        "Sunlight and terrain",
        "Equipment function"
      ]
    },
    {
      "id": "M6-4-1",
      "item": 3,
      "role": "A",
      "type": "Other information",
      "text": "The rope's storage label reads “For solar charging equipment.”",
      "factors": [
        "Sunlight and terrain",
        "Equipment function"
      ]
    },
    {
      "id": "M6-4-2",
      "item": 3,
      "role": "B",
      "type": "Limitation",
      "text": "An extra rope adds weight and makes the trip to base longer.",
      "factors": [
        "Load and ease of carrying",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-4-3",
      "item": 3,
      "role": "H",
      "type": "Benefit",
      "text": "You can use the rope to tie small items together so you do not have to carry them separately.",
      "factors": [
        "Equipment function",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-4-4",
      "item": 3,
      "role": "A",
      "type": "Other information",
      "text": "The route numbers on the map match the numbers marking locations where the rope is used.",
      "factors": [
        "Equipment function",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-4-5",
      "item": 3,
      "role": "H",
      "type": "Benefit",
      "text": "Securing the load with rope keeps it from shifting and makes it easier to carry.",
      "factors": [
        "Equipment function",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-4-6",
      "item": 3,
      "role": "B",
      "type": "Limitation",
      "text": "The rope can snag on rocks, making the load harder to carry.",
      "factors": [
        "Sunlight and terrain",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-5-1",
      "item": 4,
      "role": "H",
      "type": "Benefit",
      "text": "Lashing the first-aid kit in place with rope makes it easier to carry.",
      "factors": [
        "Equipment function",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-5-2",
      "item": 4,
      "role": "B",
      "type": "Limitation",
      "text": "The first-aid kit adds weight and makes the trip to base longer.",
      "factors": [
        "Load and ease of carrying",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-5-3",
      "item": 4,
      "role": "H",
      "type": "Benefit",
      "text": "If the radio works, base can talk you through using the first-aid kit.",
      "factors": [
        "Equipment function",
        "Contact with base"
      ]
    },
    {
      "id": "M6-5-4",
      "item": 4,
      "role": "A",
      "type": "Limitation",
      "text": "The kit's narrow handle hurts your hand on a long walk. Base cannot carry it for you, even if you call.",
      "factors": [
        "Contact with base",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-5-5",
      "item": 4,
      "role": "A",
      "type": "Limitation",
      "text": "The kit can catch on rocks, making it harder to carry.",
      "factors": [
        "Sunlight and terrain",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-5-6",
      "item": 4,
      "role": "B",
      "type": "Limitation",
      "text": "The bulky kit is difficult to carry through narrow rocky passages.",
      "factors": [
        "Sunlight and terrain",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-6-1",
      "item": 5,
      "role": "B",
      "type": "Benefit",
      "text": "Wrapping items in the fabric and securing them with rope makes them easier to carry.",
      "factors": [
        "Equipment function",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-6-2",
      "item": 5,
      "role": "H",
      "type": "Limitation",
      "text": "The fabric is bulky, making it hard to move past high ground to a spot with radio reception.",
      "factors": [
        "Sunlight and terrain",
        "Contact with base"
      ]
    },
    {
      "id": "M6-6-3",
      "item": 5,
      "role": "B",
      "type": "Limitation",
      "text": "Sharp rocks can tear the fabric and make the load harder to carry.",
      "factors": [
        "Sunlight and terrain",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-6-4",
      "item": 5,
      "role": "H",
      "type": "Limitation",
      "text": "Detouring around steep terrain while carrying the bulky fabric adds 40 minutes to the trip.",
      "factors": [
        "Sunlight and terrain",
        "Route and travel time"
      ]
    },
    {
      "id": "M6-6-5",
      "item": 5,
      "role": "A",
      "type": "Limitation",
      "text": "A bundle wrapped in fabric has no handle and is awkward to carry. Base cannot carry it for you, even if you call.",
      "factors": [
        "Contact with base",
        "Load and ease of carrying"
      ]
    },
    {
      "id": "M6-6-6",
      "item": 5,
      "role": "A",
      "type": "Limitation",
      "text": "A large bundle wrapped in fabric cannot fit through narrow, steep passages. Taking a detour makes the trip longer.",
      "factors": [
        "Sunlight and terrain",
        "Route and travel time"
      ]
    }
  ]
};
