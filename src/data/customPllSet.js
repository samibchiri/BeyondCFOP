const pllCases = [
  {
    id: "d8d8c77c-8723-4cda-8e62-c5d0374260ab",
    name: "E perm",
    group: "Diag",
    pllNumber: 0,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "x' L' U L D' L' U' L D L' U' L D' L' U L D x",
    scrambles: [
      "R2 U' B2 U2 L2 U F2 U' L2 U2 B2 U' L R F2 L' R'",
      "B2 U' L2 U2 F2 U R2 U' F2 U2 L2 U' B F R2 B' F'",
      "R2 U' B2 U2 L2 U F2 U' L2 U2 B2 U' L R F2 L' R' U2",
      "B2 U' L2 U2 F2 U R2 U' F2 U2 L2 U' B F R2 B' F' U2"
    ]
  },
  {
    id: "46776941-58ec-4768-9f44-8c7b9cbc6921",
    name: "E perm",
    group: "Diag",
    pllNumber: 0,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "R2 U' B2 U2 L2 U F2 U' L2 U2 B2 U' L R F2 L' R'",
      "B2 U' L2 U2 F2 U R2 U' F2 U2 L2 U' B F R2 B' F'",
      "R2 U' B2 U2 L2 U F2 U' L2 U2 B2 U' L R F2 L' R' U2",
      "B2 U' L2 U2 F2 U R2 U' F2 U2 L2 U' B F R2 B' F' U2"
    ],
    algs: "x' R U' R' D R U R' D' R U R' D R U' R' D' x"
  },
  {
    id: "223c253f-525c-419f-890d-fff0aa8c3872",
    name: "Na perm",
    group: "Diag",
    pllNumber: 1,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
    scrambles: [
      "L2 D2 B2 D L2 U2 L2 B2 D L2 F2 U2 L' R U2 L R'",
      "F2 L2 U2 L2 U' F2 U2 L2 U L2 F2 U2 L' R U2 L R'",
      "B2 U2 B U2 R2 B2 R2 F' U2 F2 R2 F' L R' U2 L' R'",
      "B2 U2 B' R2 F2 D2 F' R2 B2 R2 D2 F' L' R' B2 L R'"
    ]
  },
  {
    id: "c734fd32-89fa-4f3b-a0e4-92448125296d",
    name: "Na perm",
    group: "Diag",
    pllNumber: 1,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "L2 D2 B2 D L2 U2 L2 B2 D L2 F2 U2 L' R U2 L R'",
      "F2 L2 U2 L2 U' F2 U2 L2 U L2 F2 U2 L' R U2 L R'",
      "B2 U2 B U2 R2 B2 R2 F' U2 F2 R2 F' L R' U2 L' R'",
      "B2 U2 B' R2 F2 D2 F' R2 B2 R2 D2 F' L' R' B2 L R'"
    ],
    algs: "z U R' D R2 U' R D' U R' D R2 U' R D' z'"
  },
  {
    id: "8d6971f5-b5ba-442e-ab48-7abfe861a235",
    name: "Nb perm",
    group: "Diag",
    pllNumber: 2,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R' U R U' R' F' U' F R U R' F R' F' R U' R",
    scrambles: [
      "F2 R2 U2 R2 U F2 U2 R2 U' R2 F2 U2 L' R U2 L R'",
      "B2 U2 B L2 B2 U2 F R2 B2 R2 U2 F' L R' U2 L R",
      "B2 U2 B' U2 L2 F2 R2 F D2 F2 R2 F' L R B2 L R'",
      "R2 D2 B2 D' R2 U2 R2 B2 D' R2 F2 U2 L' R U2 L R'"
    ]
  },
  {
    id: "a6cdf0fa-c92e-4c06-88f1-1bc5d26e35d9",
    name: "Nb perm",
    group: "Diag",
    pllNumber: 2,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "F2 R2 U2 R2 U F2 U2 R2 U' R2 F2 U2 L' R U2 L R'",
      "B2 U2 B L2 B2 U2 F R2 B2 R2 U2 F' L R' U2 L R",
      "B2 U2 B' U2 L2 F2 R2 F D2 F2 R2 F' L R B2 L R'",
      "R2 D2 B2 D' R2 U2 R2 B2 D' R2 F2 U2 L' R U2 L R'"
    ],
    algs: "z D' R U' R2 D R' U D' R U' R2 D R' U z'"
  },
  {
    id: "e87522c1-710c-4662-9dc9-58df29c4aa6d",
    name: "V perm",
    group: "Diag",
    pllNumber: 3,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R' U R' U' y R' F' R2 U' R' U R' F R F",
    scrambles: [
      "L2 U2 B2 U R2 U2 B2 U R2 U2 B2 U L' R B2 L' R",
      "B2 D2 L2 U' F2 D2 L2 U' B2 U2 L2 U L' R B2 L' R",
      "B2 U' L2 R2 D' L2 D F2 D2 R2 U' B2 L R' F2 L R",
      "L2 U2 F2 U' R2 U2 F2 U' R2 U2 F2 U' L R' F2 L R'"
    ]
  },
  {
    id: "e4b24f0c-83b8-4612-abc8-5149f8b4dcf5",
    name: "V perm",
    group: "Diag",
    pllNumber: 3,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "L2 U2 B2 U R2 U2 B2 U R2 U2 B2 U L' R B2 L' R",
      "B2 D2 L2 U' F2 D2 L2 U' B2 U2 L2 U L' R B2 L' R",
      "B2 U' L2 R2 D' L2 D F2 D2 R2 U' B2 L R' F2 L R",
      "L2 U2 F2 U' R2 U2 F2 U' R2 U2 F2 U' L R' F2 L R'"
    ],
    algs: "R' U R' U' R D' R' D R' U D' R2 U' R2 D R2"
  },
  {
    id: "f03c39a9-d644-4bd3-b0f5-e54f03e718b6",
    name: "Y perm",
    group: "Diag",
    pllNumber: 4,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    scrambles: [
      "L2 U' L2 D F2 D' F2 U' R2 U R2 U L R F2 L' R'",
      "L2 U' R2 D F2 D' R2 U' L2 U L2 U' L' R' U2 L' R",
      "L2 U2 B2 U' L2 U2 B2 U L2 U2 B2 U' L' R B2 L R'",
      "B2 D F2 D' R2 U F2 D F2 U' B2 U L' R U2 L' R'"
    ]
  },
  {
    id: "dbf62739-0bc8-40cc-835e-7eabb130d60f",
    name: "Y perm",
    group: "Diag",
    pllNumber: 4,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "L2 U' L2 D F2 D' F2 U' R2 U R2 U L R F2 L' R'",
      "L2 U' R2 D F2 D' R2 U' L2 U L2 U' L' R' U2 L' R",
      "L2 U2 B2 U' L2 U2 B2 U L2 U2 B2 U' L' R B2 L R'",
      "B2 D F2 D' R2 U F2 D F2 U' B2 U L' R U2 L' R'"
    ],
    algs: "F R' F R2 U' R' U' R U R' F' R U R' U' F'"
  },
  {
    id: "1cbfe7c9-cbf1-4da7-8e2d-574174e5b0db",
    name: "H perm",
    group: "EPLL",
    pllNumber: 5,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "M2 U M2 U2 M2 U M2",
    scrambles: [
      "L2 B2 F2 R2 D' L2 B2 F2 R2",
      "L2 B2 F2 R2 D L2 B2 F2 R2",
      "L2 B2 F2 R2 D' L2 B2 F2 R2 U'",
      "L2 B2 F2 R2 D L2 B2 F2 R2 U'"
    ]
  },
  {
    id: "4ff54e6f-4251-475f-b39f-b7b979c491f8",
    name: "H perm",
    group: "EPLL",
    pllNumber: 5,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "L2 B2 F2 R2 D' L2 B2 F2 R2",
      "L2 B2 F2 R2 D L2 B2 F2 R2",
      "L2 B2 F2 R2 D' L2 B2 F2 R2 U'",
      "L2 B2 F2 R2 D L2 B2 F2 R2 U'"
    ],
    algs: "M2 U' M2 U2 M2 U' M2"
  },
  {
    id: "2fc89642-679f-42cf-8465-da6768622f55",
    name: "Ua perm",
    group: "EPLL",
    pllNumber: 6,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "M2 U M U2 M' U M2",
    scrambles: [
      "F2 U' R2 B2 L2 D L2 B2 R2 U2 F2",
      "R2 U' F2 R2 F2 U2 F2 R2 F2 U' R2",
      "R2 U' F2 L2 B2 D B2 L2 F2 U2 R2",
      "R2 U2 F2 L2 B2 D B2 L2 F2 U' R2"
    ]
  },
  {
    id: "dfd549f7-f8cf-4d75-b431-330cf38999a3",
    name: "Ua perm",
    group: "EPLL",
    pllNumber: 6,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "F2 U' R2 B2 L2 D L2 B2 R2 U2 F2",
      "R2 U' F2 R2 F2 U2 F2 R2 F2 U' R2",
      "R2 U' F2 L2 B2 D B2 L2 F2 U2 R2",
      "R2 U2 F2 L2 B2 D B2 L2 F2 U' R2"
    ],
    algs: "R U' R U R U R U' R' U' R2"
  },
  {
    id: "7fa99a4a-8ccf-4ee2-bedd-ac5ea27abd23",
    name: "Ub perm",
    group: "EPLL",
    pllNumber: 7,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "M2 U' M U2 M' U' M2",
    scrambles: [
      "F2 U2 R2 B2 L2 D' L2 B2 R2 U F2",
      "R2 U2 F2 L2 B2 D' B2 L2 F2 U R2",
      "R2 U F2 L2 B2 D' B2 L2 F2 U2 R2",
      "R2 U F2 R2 F2 U2 F2 R2 F2 U R2"
    ]
  },
  {
    id: "bba211a9-ac15-4544-a25a-775ba9c5fe8b",
    name: "Ub perm",
    group: "EPLL",
    pllNumber: 7,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "F2 U2 R2 B2 L2 D' L2 B2 R2 U F2",
      "R2 U2 F2 L2 B2 D' B2 L2 F2 U R2",
      "R2 U F2 L2 B2 D' B2 L2 F2 U2 R2",
      "R2 U F2 R2 F2 U2 F2 R2 F2 U R2"
    ],
    algs: "R2 U R U R' U' R' U' R' U R'"
  },
  {
    id: "2b1eb34d-4a94-4efc-a902-1753f5fb7720",
    name: "Z perm",
    group: "EPLL",
    pllNumber: 8,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "M' U' M2 U' M2 U' M' U2 M2",
    scrambles: [
      "F2 R2 U' F2 U R2 F2 R2 U R2 U' R2",
      "B2 R2 U B2 U' R2 B2 R2 U' R2 U R2",
      "L2 R2 D L2 R2 U L2 B2 L2 R2 F2 R2",
      "L2 R2 D' L2 R2 U' L2 B2 L2 R2 F2 R2"
    ]
  },
  {
    id: "7eb307b5-8570-46ff-a457-7bc4594702e4",
    name: "Z perm",
    group: "EPLL",
    pllNumber: 8,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "F2 R2 U' F2 U R2 F2 R2 U R2 U' R2",
      "B2 R2 U B2 U' R2 B2 R2 U' R2 U R2",
      "L2 R2 D L2 R2 U L2 B2 L2 R2 F2 R2",
      "L2 R2 D' L2 R2 U' L2 B2 L2 R2 F2 R2"
    ],
    algs: "M' U M2 U M2 U M' U2 M2"
  },
  {
    id: "d9ad5a9e-d5b2-4eba-8a00-60e076e5e54a",
    name: "Aa perm",
    group: "A",
    pllNumber: 9,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "U x R' U R' D2 R U' R' D2 R2 x'",
    scrambles: [
      "F2 D' F2 D R2 F2 U F2 U' R2",
      "R2 D' F2 D B2 D' F2 D B2 R2",
      "R2 U' F2 U B2 U' F2 U B2 R2",
      "R2 F2 D B2 D' F2 D B2 D' R2"
    ]
  },
  {
    id: "2d62300d-7fa6-466e-a20b-925dc6e579f2",
    name: "Aa perm",
    group: "A",
    pllNumber: 9,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "F2 D' F2 D R2 F2 U F2 U' R2",
      "R2 D' F2 D B2 D' F2 D B2 R2",
      "R2 U' F2 U B2 U' F2 U B2 R2",
      "R2 F2 D B2 D' F2 D B2 D' R2"
    ],
    algs: "x L2 D2 L' U' L D2 L' U L' x'"
  },
  {
    id: "1f2cb9c9-e7cf-45e6-aeea-5b5652bd08f1",
    name: "Ab perm",
    group: "A",
    pllNumber: 10,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "U2 x R2' D2 R U R' D2 R U' R x'",
    scrambles: [
      "R2 D B2 D' F2 D B2 D' F2 R2",
      "R2 U B2 U' F2 U B2 U' F2 R2",
      "R2 B2 D' F2 D B2 D' F2 D R2",
      "R2 B2 U' F2 U B2 U' F2 U R2"
    ]
  },
  {
    id: "7e0f0ec3-dcdc-4e39-b569-e9a7117563b1",
    name: "Ab perm",
    group: "A",
    pllNumber: 10,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "R2 D B2 D' F2 D B2 D' F2 R2",
      "R2 U B2 U' F2 U B2 U' F2 R2",
      "R2 B2 D' F2 D B2 D' F2 D R2",
      "R2 B2 U' F2 U B2 U' F2 U R2"
    ],
    algs: "x' L2 D2 L U L' D2 L U' L x"
  },
  {
    id: "e8979562-abea-43f2-a0b4-b0fa54507d67",
    name: "F perm",
    group: "Other",
    pllNumber: 11,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
    scrambles: [
      "L2 U' L2 U' L2 U2 F2 U L2 U' L2 U' B' F' U2 B F'",
      "L2 D2 F2 L2 B2 U' L2 D' F2 U F2 U' L R' D2 L R'",
      "F2 D2 L2 F2 R2 U F2 D L2 U' L2 U B F' D2 B F'",
      "F2 D F2 D' B2 D' R2 B2 L2 U2 B2 D B F' U2 B F'"
    ]
  },
  {
    id: "24422e36-4db8-48fe-8cd7-f8f0c66ba50d",
    name: "F perm",
    group: "Other",
    pllNumber: 11,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "L2 U' L2 U' L2 U2 F2 U L2 U' L2 U' B' F' U2 B F'",
      "L2 D2 F2 L2 B2 U' L2 D' F2 U F2 U' L R' D2 L R'",
      "F2 D2 L2 F2 R2 U F2 D L2 U' L2 U B F' D2 B F'",
      "F2 D F2 D' B2 D' R2 B2 L2 U2 B2 D B F' U2 B F'"
    ]
  },
  {
    id: "dbbcc2a2-a2f4-41f1-95eb-5deeec103f54",
    name: "T perm",
    group: "Other",
    pllNumber: 12,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R U R' U' R' F R2 U' R' U' R U R' F'",
    scrambles: [
      "F2 D R2 U' R2 F2 D' L2 U L2",
      "L2 D F2 U' F2 L2 D' B2 U B2",
      "F2 D' L2 U L2 F2 D R2 U' R2",
      "R2 D B2 U' B2 R2 D' F2 U F2"
    ]
  },
  {
    id: "520ddc66-a38b-456c-94a4-b658e7c159b0",
    name: "T perm",
    group: "Other",
    pllNumber: 12,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "F2 D R2 U' R2 F2 D' L2 U L2",
      "L2 D F2 U' F2 L2 D' B2 U B2",
      "F2 D' L2 U L2 F2 D R2 U' R2",
      "R2 D B2 U' B2 R2 D' F2 U F2"
    ]
  },
  {
    id: "8f30e27f-5860-4b9d-bbba-62f16d5b8ecc",
    name: "Ja perm",
    group: "J",
    pllNumber: 13,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "x R2 F R F' R U2 r' U r U2 x'",
    scrambles: [
      "R2 F2 U' F2 D R2 D' R2 U R2",
      "B2 R2 U' R2 D B2 D' B2 U B2",
      "R2 D' F2 D F2 U' F2 U F2 R2",
      "F2 D' L2 D L2 U' L2 U L2 F2"
    ]
  },
  {
    id: "02286bc4-4f99-4b6d-9ef4-6dfd91035978",
    name: "Ja perm",
    group: "J",
    pllNumber: 13,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "R2 F2 U' F2 D R2 D' R2 U R2",
      "B2 R2 U' R2 D B2 D' B2 U B2",
      "R2 D' F2 D F2 U' F2 U F2 R2",
      "F2 D' L2 D L2 U' L2 U L2 F2"
    ],
    algs: "L' U' L F L' U' L U L F' L2 U L"
  },
  {
    id: "b93afe52-4a87-47c2-bc70-31aa2fa0bfd4",
    name: "Jb perm",
    group: "J",
    pllNumber: 14,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R U R' F' R U R' U' R' F R2 U' R'",
    scrambles: [
      "B2 L2 U L2 D' B2 D B2 U' B2",
      "R2 B2 U B2 D' R2 D R2 U' R2",
      "L2 D F2 D' F2 U F2 U' F2 L2",
      "B2 D L2 D' L2 U L2 U' L2 B2"
    ]
  },
  {
    id: "38bc67db-c288-4b8a-8050-c335d16aebde",
    name: "Jb perm",
    group: "J",
    pllNumber: 14,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "B2 L2 U L2 D' B2 D B2 U' B2",
      "R2 B2 U B2 D' R2 D R2 U' R2",
      "L2 D F2 D' F2 U F2 U' F2 L2",
      "B2 D L2 D' L2 U L2 U' L2 B2"
    ]
  },
  {
    id: "2b41d6b4-528e-4aba-89cf-9430d0dc6ef8",
    name: "Ra perm",
    group: "R",
    pllNumber: 15,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R U R' F' R U2 R' U2 R' F R U R U2 R'",
    scrambles: [
      "R2 D' R2 B2 U' R2 U L2 U' F2 L R' B2 L R'",
      "L2 D' R2 F2 U' R2 U L2 U' B2 L R' F2 L' R",
      "U R2 D' R2 B2 U' R2 U L2 U' F2 L R' B2 L R'",
      "B2 L2 R2 D L2 D' R2 D B2 R2 U L R F2 L' R"
    ]
  },
  {
    id: "494599c8-9cdb-4d3d-b02a-1fa8d458d5bb",
    name: "Ra perm",
    group: "R",
    pllNumber: 15,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "R2 D' R2 B2 U' R2 U L2 U' F2 L R' B2 L R'",
      "L2 D' R2 F2 U' R2 U L2 U' B2 L R' F2 L' R",
      "U R2 D' R2 B2 U' R2 U L2 U' F2 L R' B2 L R'",
      "B2 L2 R2 D L2 D' R2 D B2 R2 U L R F2 L' R"
    ],
    algs: "R U' R' U' R U R D R' U' R D' R' U2 R'"
  },
  {
    id: "6f10e8f8-a4c7-4526-8d8b-3911388ecc49",
    name: "Rb perm",
    group: "R",
    pllNumber: 16,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R2 F R U R U' R' F' R U2 R' U2 R",
    scrambles: [
      "L2 D L2 B2 U L2 U' R2 U F2 L R' B2 L R'",
      "R2 D L2 F2 U L2 U' R2 U B2 L R' F2 L' R",
      "R2 B2 D F2 D' R2 D B2 R2 U F2 L' R' U2 L' R'",
      "U' L2 D L2 B2 U L2 U' R2 U F2 L R' B2 L R'"
    ]
  },
  {
    id: "51de6601-5a00-45f2-9166-7bfe5fe40405",
    name: "Rb perm",
    group: "R",
    pllNumber: 16,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "L2 D L2 B2 U L2 U' R2 U F2 L R' B2 L R'",
      "R2 D L2 F2 U L2 U' R2 U B2 L R' F2 L' R",
      "R2 B2 D F2 D' R2 D B2 R2 U F2 L' R' U2 L' R'",
      "U' L2 D L2 B2 U L2 U' R2 U F2 L R' B2 L R'"
    ],
    algs: "R' U2 R U2 R' F R U R' U' R' F' R2"
  },
  {
    id: "927a402c-3def-44a9-a59a-3d47fa4493cc",
    name: "Ga perm",
    group: "G",
    pllNumber: 17,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R2 U R' U R' U' R U' R2 U' D R' U R D'",
    scrambles: [
      "L2 B2 D F2 D' F2 U F2 U' B2 F2 L2",
      "B2 R2 D L2 D' L2 U L2 U' L2 R2 B2",
      "F2 L2 D R2 D' R2 U R2 U' L2 R2 F2",
      "R2 F2 D B2 D' B2 U B2 U' B2 F2 R2"
    ]
  },
  {
    id: "b7e61536-a9b5-4fa5-9689-572ff91f8457",
    name: "Ga perm",
    group: "G",
    pllNumber: 17,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "L2 B2 D F2 D' F2 U F2 U' B2 F2 L2",
      "B2 R2 D L2 D' L2 U L2 U' L2 R2 B2",
      "F2 L2 D R2 D' R2 U R2 U' L2 R2 F2",
      "R2 F2 D B2 D' B2 U B2 U' B2 F2 R2"
    ],
    algs: "R2 u R' U R' U' R u' R2 y' R' U R"
  },
  {
    id: "78b7d37e-5057-45d7-aa93-46a8af9634f1",
    name: "Gb perm",
    group: "G",
    pllNumber: 18,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R' U' R U D' R2 U R' U R U' R U' R2 D",
    scrambles: [
      "R2 B2 F2 U B2 D' R2 D R2 U' F2 R2",
      "B2 L2 R2 U L2 D' B2 D B2 U' R2 B2",
      "F2 L2 R2 U R2 D' F2 D F2 U' L2 F2",
      "L2 B2 F2 U F2 D' L2 D L2 U' B2 L2"
    ]
  },
  {
    id: "9ae80e5d-c023-41dd-b80a-3d75d2f3286f",
    name: "Gb perm",
    group: "G",
    pllNumber: 18,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "R2 B2 F2 U B2 D' R2 D R2 U' F2 R2",
      "B2 L2 R2 U L2 D' B2 D B2 U' R2 B2",
      "F2 L2 R2 U R2 D' F2 D F2 U' L2 F2",
      "L2 B2 F2 U F2 D' L2 D L2 U' B2 L2"
    ],
    algs: "F' U' F R2 u R' U R U' R u' R2"
  },
  {
    id: "2f2b7c96-480f-48e7-adb6-e32fefe80bb6",
    name: "Gc perm",
    group: "G",
    pllNumber: 19,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R2 U' R U' R U R' U R2 U D' R U' R' D",
    scrambles: [
      "B2 L2 D' R2 D R2 U' R2 U L2 R2 B2",
      "R2 B2 D' F2 D F2 U' F2 U B2 F2 R2",
      "F2 R2 D' L2 D L2 U' L2 U L2 R2 F2",
      "L2 F2 D' B2 D B2 U' B2 U B2 F2 L2"
    ]
  },
  {
    id: "28143f2e-7bb0-43d8-a8ec-543da2d4f5a7",
    name: "Gc perm",
    group: "G",
    pllNumber: 19,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "B2 L2 D' R2 D R2 U' R2 U L2 R2 B2",
      "R2 B2 D' F2 D F2 U' F2 U B2 F2 R2",
      "F2 R2 D' L2 D L2 U' L2 U L2 R2 F2",
      "L2 F2 D' B2 D B2 U' B2 U B2 F2 L2"
    ],
    algs: "R2 F2 R U2 R U2 R' F R U R' U' R' F R2"
  },
  {
    id: "e80d7e5d-64b1-41f2-bd4a-79e2d335e2e8",
    name: "Gd perm",
    group: "G",
    pllNumber: 20,
    algNumber: 0,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    algs: "R U R' U' D R2 U' R U' R' U R' U R2 D'",
    scrambles: [
      "B2 L2 R2 U' R2 D B2 D' B2 U L2 B2",
      "F2 L2 R2 U' L2 D F2 D' F2 U R2 F2",
      "R2 B2 F2 U' F2 D R2 D' R2 U B2 R2",
      "L2 B2 F2 U' B2 D L2 D' L2 U F2 L2"
    ]
  },
  {
    id: "5df196b3-5b8a-41e9-8ea9-cd0975e43b6e",
    name: "Gd perm",
    group: "G",
    pllNumber: 20,
    algNumber: 1,
    algAttemptCount: null,
    algSpeed: null,
    algTps: null,
    scrambles: [
      "B2 L2 R2 U' R2 D B2 D' B2 U L2 B2",
      "F2 L2 R2 U' L2 D F2 D' F2 U R2 F2",
      "R2 B2 F2 U' F2 D R2 D' R2 U B2 R2",
      "L2 B2 F2 U' B2 D L2 D' L2 U F2 L2"
    ],
    algs: "R U R' y' R2 u' R U' R' U R' u R2"
  }
];

export default pllCases;
