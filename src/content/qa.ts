export type BugReport = {
  id: string;
  severity: "High" | "Medium";
  title: string;
  environment: string;
  status: string;
  steps: string[];
  expected: string;
  actual: string;
  cause: string;
  fix: string[];
  check: string;
};

export const bugReports: BugReport[] = [
  {
    id: "MC-001",
    severity: "High",
    title: "Players cannot connect to Simple Voice Chat",
    environment: "Minecraft 1.20.1 Forge, Simple Voice Chat",
    status: "Fixed",
    steps: [
      "Start the server and join with the modpack client.",
      "Join from a player machine outside my local network.",
      "Check the voice chat status in game.",
    ],
    expected: "Players join the game and can talk to each other by voice.",
    actual:
      "Players could join the game but voice chat did not connect. The server log showed “Port Failed to Connect to Simple Voice Chat”.",
    cause:
      "Voice chat uses its own network port, separate from the main game connection. Players could reach the game through the server’s tunnel but not the voice chat port.",
    fix: [
      "Created a separate Playit.gg tunnel for the voice chat port, alongside the Minecraft server tunnel.",
      "Changed the host address in the Simple Voice Chat config to the tunnel’s address. The port number is left out on purpose.",
    ],
    check: "Players on the server tested voice chat after the change.",
  },
  {
    id: "MC-002",
    severity: "High",
    title: "Client and server files do not match, causing a join failure",
    environment: "Cozy Lunchtime modpack 1.20.1",
    status: "Fixed",
    steps: ["Install the modpack on the client.", "Try to join the server."],
    expected: "The client joins with no errors.",
    actual:
      "The connection was refused because the client and server game files did not match. The log said the two copies of Field Guide 1.20.1 were out of sync.",
    cause:
      "The Field Guide config did not match what the server expected. The EXP values were missing and the lens craftable setting was false.",
    fix: [
      "Changed “lens craftable” from false to true in the Field Guide config.",
      "Added the missing EXP values to match the server: Exploring New Terrain 20, Discovering New Mobs 5, Discovering New Plants 2.",
    ],
    check: "After the change, players joined without issues.",
  },
  {
    id: "MC-003",
    severity: "Medium",
    title: "Server falls behind when one player explores new terrain",
    environment: "Cozy Lunchtime 1.20.1 with Create",
    status: "Partly fixed",
    steps: [
      "One player travels far from spawn into terrain nobody has explored.",
      "Watch the server’s ticks per second (TPS) and log while they travel.",
    ],
    expected: "TPS stays near 20.",
    actual:
      "In one case a player explored about 7,000 blocks and the server fell about 10 ticks (530 ms) behind.",
    cause:
      "The lag appears while chunks load for the explorer, and Create adds to the server load. It does not appear with several players online who are not exploring.",
    fix: ["Lowered the server’s RAM allocation from 11 GB to 8 GB to leave more room for the rest of the machine."],
    check: "The server lags less but still falls behind from time to time.",
  },
];

export const testCases = [
  { id: "TC-01", name: "Join from outside the network", expected: "Joins with no mismatch error", result: "Fixed (MC-002)" },
  { id: "TC-02", name: "Voice chat connects", expected: "Both players hear each other", result: "Fixed (MC-001)" },
  { id: "TC-03", name: "Clean startup", expected: "No errors or missing mod warnings", result: "Pass" },
  { id: "TC-04", name: "Save survives a restart", expected: "Build and inventory unchanged", result: "Pass" },
  { id: "TC-05", name: "Rejoin five times quickly", expected: "No crash, no duplicate items", result: "Pass" },
  { id: "TC-06", name: "Performance with several players", expected: "TPS stays near 20", result: "Lags when one player explores (MC-003)" },
  { id: "TC-07", name: "Re-run all tests after a mod update", expected: "All pass", result: "Only the TC-06 lag remains" },
];

export const testPlan = [
  { name: "Scope", detail: "Joining, voice chat, mod compatibility, world save and restart, performance, and modpack updates." },
  { name: "Smoke test", detail: "The server starts with no errors in the log, a client joins, and voice chat connects." },
  { name: "Regression", detail: "Re-run every test case after any mod, modpack or config change." },
  { name: "Exploratory", detail: "Play for 30 to 45 minutes trying odd inputs, such as rejoining fast or crossing chunk borders." },
  { name: "Exit criteria", detail: "No open High bugs, and all test cases run on the current version." },
];
