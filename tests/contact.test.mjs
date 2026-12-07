import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";

const options = JSON.parse(await readFile(new URL("../public/api/contact-options.json", import.meta.url)));
let server;
let testDirectory;
let baseUrl;
let clientId = 0;
let serverError = "";
let connectionError = "";

before(async () => {
  testDirectory = await mkdtemp(join(tmpdir(), "hardware-contact-test-"));
  const portReservation = createServer();
  portReservation.listen(0, "127.0.0.1");
  await once(portReservation, "listening");
  const { port } = portReservation.address();
  await new Promise((resolve) => portReservation.close(resolve));
  baseUrl = `http://127.0.0.1:${port}`;
  server = spawn(process.env.CONTACT_TEST_PHP || "php", [
    "-n", "-S", `127.0.0.1:${port}`, "tests/fixtures/contact-router.php",
  ], {
    cwd: new URL("../", import.meta.url),
    env: {
      ...process.env,
      CONTACT_TEST_MAIL_CAPTURE: join(testDirectory, "mail.json"),
      CONTACT_TEST_TEMP_DIR: testDirectory,
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  server.on("error", (error) => { serverError = error.message; });
  server.stderr.on("data", (data) => { serverError += data; });
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      await fetch(baseUrl);
      return;
    } catch (error) {
      connectionError = `${error.message}: ${error.cause?.message || ""}`;
      if (server.exitCode !== null || serverError.includes("ENOENT")) break;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error(`PHP test server failed to start. Set CONTACT_TEST_PHP to a working PHP executable. ${connectionError} ${serverError}`);
});

after(async () => {
  if (server && server.exitCode === null) {
    const exited = once(server, "exit");
    server.kill();
    await exited;
  }
  if (testDirectory) await rm(testDirectory, { recursive: true, force: true });
});

async function submit(overrides = {}, headers = {}) {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://hardwarehouses.com",
      "X-Test-Client-IP": `test-client-${++clientId}`,
      ...headers,
    },
    body: JSON.stringify({
      name: "Test Visitor",
      email: "visitor@example.com",
      message: "Please help with our hardware project.",
      productStage: "specs_ready",
      ...overrides,
    }),
  });
  return { response, result: await response.json() };
}

const classifications = [
  ["idea", "Nurture", "Consulting / feasibility", true],
  ["specs_ready", "High", "Custom Hardware Design, Prototype Development", true],
  ["working_prototype", "High", "Testing and Validation, Manufacturing Support", true],
  ["already_selling", "High", "Hardware Updates and Improvements", true],
  ["team_extension", "Medium-high", "Team extension", true],
  ["supplier_vendor", "Filtered", "None — supplier / vendor enquiry", false],
];

for (const [productStage, priority, recommendedService, salesFollowUp] of classifications) {
  test(`classifies ${productStage} and includes the choices in email`, async () => {
    const { response, result } = await submit({
      productStage, service: "pcb_design", industry: "industrial_automation",
      priority: "Forged priority", salesFollowUp: !salesFollowUp,
    });
    assert.equal(response.status, 200);
    assert.deepEqual(result, { success: true, salesFollowUp, priority });
    const mail = JSON.parse(await readFile(join(testDirectory, "mail.json")));
    assert.equal(mail.to, "info@hardwarehouses.com");
    assert.ok(mail.body.includes(options.productStages.find((stage) => stage.value === productStage).label));
    assert.ok(mail.body.includes("What do you need?: PCB design"));
    assert.ok(mail.body.includes("Which industry is your product for?: Industrial automation"));
    assert.ok(mail.body.includes(`Recommended service: ${recommendedService}`));
    assert.ok(mail.body.includes(`Priority: ${priority}`));
    assert.ok(!mail.body.includes("Forged priority"));
    assert.ok(mail.headers.includes("Reply-To: visitor@example.com"));
    if (!salesFollowUp) {
      assert.ok(mail.subject.includes("Filtered - do not call"));
      assert.ok(mail.body.includes("No — supplier / vendor; filter out, do not call"));
    }
  });
}

test("accepts omitted and empty optional fields", async () => {
  for (const fields of [{}, { service: "", industry: "" }]) {
    const { response } = await submit(fields);
    assert.equal(response.status, 200);
    const mail = JSON.parse(await readFile(join(testDirectory, "mail.json")));
    assert.ok(mail.body.includes("What do you need?: Not specified"));
    assert.ok(mail.body.includes("Which industry is your product for?: Not specified"));
  }
});

test("accepts every service and industry choice", async () => {
  for (const service of options.services) {
    assert.equal((await submit({ service: service.value })).response.status, 200);
  }
  for (const industry of options.industries) {
    assert.equal((await submit({ industry: industry.value })).response.status, 200);
  }
});

test("rejects missing, unknown, and non-string choices", async () => {
  for (const fields of [
    { productStage: undefined }, { productStage: "" }, { productStage: "invalid" },
    { productStage: [] }, { productStage: 123 }, { productStage: null },
    { service: "invalid" }, { service: {} }, { industry: "invalid" }, { industry: true },
    { service: "PCB design\r\nInjected: value" },
  ]) {
    const { response, result } = await submit(fields);
    assert.equal(response.status, 422, JSON.stringify(fields));
    assert.equal(typeof result.error, "string");
  }
});

test("does not report success when mail fails", async () => {
  const { response, result } = await submit({}, { "X-Test-Mail-Failure": "1" });
  assert.equal(response.status, 503);
  assert.equal(result.success, undefined);
});

test("preserves honeypot handling without qualifying it as a lead", async () => {
  const { response, result } = await submit({ website: "spam.example", productStage: "" });
  assert.equal(response.status, 200);
  assert.deepEqual(result, { success: true });
});

test("preserves the per-client request limit", async () => {
  for (let request = 0; request < 6; request++) {
    const { response } = await submit({}, { "X-Test-Client-IP": "rate-limit-client" });
    assert.equal(response.status, request < 5 ? 200 : 429);
  }
});
